#!/usr/bin/env bash
set -euo pipefail

CONTAINER_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "$CONTAINER_DIR/.." && pwd)"
RUNTIME_ENV="${TRADES_RUNTIME_ENV:-$ROOT_DIR/.env}"
RUNTIME_ENV_EXAMPLE="$ROOT_DIR/.env.example"
DEPLOY_ENV="${TRADES_DEPLOY_ENV:-$CONTAINER_DIR/deploy.env}"
DEPLOY_ENV_EXAMPLE="$CONTAINER_DIR/deploy.env.example"
COMPOSE_FILE="$CONTAINER_DIR/docker-compose.yml"

usage() {
  cat <<'EOF'
Usage: bash setup.sh

Interactive Tirupur Connect container installation.

The installer reviews Docker resources, host ports, database identity, and
administrator credentials. Application URLs and secrets are read from the root .env.
Press Enter at any prompt to keep the displayed value.

Configuration:
  .env                    Tirupur Connect runtime settings
  .container/deploy.env  Docker topology and shared-infrastructure settings

Included:
  - Repository-owned Framework public platform contracts
  - Repository-owned UI
  - Tirupur Connect Platform API and Web
  - Reused existing CXApp Docker network, MariaDB, and Redis

Excluded:
  - CXApp applications, Billing, DevKit, Mail, TMApp, Media, and all other stacks

The setup builds only this self-contained Tirupur Connect repository and reuses
the current CXApp network and its running MariaDB and Redis containers.
Shared resources are validated and connected, but are never created, recreated,
stopped, pruned, or removed here.
EOF
}

case "${1:-}" in
  "") ;;
  -h|--help)
    usage
    exit 0
    ;;
  *)
    echo "Unknown option: $1" >&2
    usage >&2
    exit 64
    ;;
esac

require_command() {
  command -v "$1" >/dev/null 2>&1 || {
    echo "Required command is unavailable: $1" >&2
    exit 69
  }
}

file_value() {
  local file="$1" key="$2" default_value="${3:-}" value
  value="$(grep -E "^${key}=" "$file" 2>/dev/null | tail -n 1 | cut -d= -f2- || true)"
  printf '%s' "${value:-$default_value}" | tr -d '\r'
}

set_file_value() {
  local file="$1" key="$2" value="$3" temporary
  temporary="${file}.tmp"
  KEY="$key" VALUE="$value" awk '
    BEGIN { found = 0 }
    index($0, ENVIRON["KEY"] "=") == 1 {
      print ENVIRON["KEY"] "=" ENVIRON["VALUE"]
      found = 1
      next
    }
    { print }
    END { if (!found) print ENVIRON["KEY"] "=" ENVIRON["VALUE"] }
  ' "$file" > "$temporary"
  mv "$temporary" "$file"
}

set_default_if_empty() {
  local file="$1" key="$2" value="$3"
  [[ -n "$(file_value "$file" "$key")" ]] || set_file_value "$file" "$key" "$value"
}

generate_secret() {
  if command -v openssl >/dev/null 2>&1; then
    openssl rand -hex 32
  else
    node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
  fi
}

ensure_secret() {
  local file="$1" key="$2" value
  value="$(file_value "$file" "$key")"
  case "$value" in
    ""|generate-with-setup|change_this*)
      set_file_value "$file" "$key" "$(generate_secret)"
      ;;
  esac
}

prompt_setting() {
  local file="$1" key="$2" label="$3" default_value="$4" current value
  current="$(file_value "$file" "$key" "$default_value")"
  read -r -p "$label [$current]: " value
  set_file_value "$file" "$key" "${value:-$current}"
}

prompt_secret_if_empty() {
  local file="$1" key="$2" label="$3" value confirmation
  [[ -n "$(file_value "$file" "$key")" ]] && return
  while true; do
    read -r -s -p "$label: " value
    echo
    [[ -n "$value" ]] || {
      echo "$label cannot be empty." >&2
      continue
    }
    read -r -s -p "Confirm $label: " confirmation
    echo
    if [[ "$value" == "$confirmation" ]]; then
      set_file_value "$file" "$key" "$value"
      return
    fi
    echo "Values do not match. Try again." >&2
  done
}

prompt_secret() {
  local file="$1" key="$2" label="$3" current answer
  current="$(file_value "$file" "$key")"
  if [[ -n "$current" && "$current" != generate-with-setup && "$current" != change_this* ]]; then
    read -r -p "$label is configured. Keep it? [Y/n] " answer
    case "${answer:-Y}" in
      n|N|no|No|NO)
        set_file_value "$file" "$key" ""
        ;;
      *)
        return
        ;;
    esac
  fi
  prompt_secret_if_empty "$file" "$key" "$label"
}

prepare_deploy_environment() {
  if [[ ! -f "$DEPLOY_ENV" ]]; then
    cp "$DEPLOY_ENV_EXAMPLE" "$DEPLOY_ENV"
    echo "Created protected deployment settings: $DEPLOY_ENV"
  fi

  local version node_version npm_version
  set_default_if_empty "$DEPLOY_ENV" DB_NAME tirupur_connect_db
  set_default_if_empty "$DEPLOY_ENV" DB_USER tirupur_connect
  ensure_secret "$DEPLOY_ENV" DB_PASSWORD
  version="$(grep -m1 '"version"' "$ROOT_DIR/package.json" | cut -d'"' -f4)"
  node_version="$(grep -m1 '"node"' "$ROOT_DIR/package.json" | cut -d'"' -f4 | sed 's/^[^0-9]*//')"
  npm_version="$(grep -m1 '"packageManager"' "$ROOT_DIR/package.json" | cut -d'"' -f4 | sed 's/^npm@//')"
  set_file_value "$DEPLOY_ENV" TRADES_IMAGE_TAG "$version"
  set_file_value "$DEPLOY_ENV" NODE_RUNTIME_VERSION "$node_version"
  set_file_value "$DEPLOY_ENV" NPM_RUNTIME_VERSION "$npm_version"
  chmod 600 "$DEPLOY_ENV" 2>/dev/null || true
}

configure_deploy_environment() {
  echo
  echo "Docker deployment settings"
  prompt_setting "$DEPLOY_ENV" TRADES_COMPOSE_PROJECT "Compose project" tirupur-connect
  prompt_setting "$DEPLOY_ENV" TRADES_IMAGE_REGISTRY "Image registry/prefix" tirupur-connect
  prompt_setting "$DEPLOY_ENV" TRADES_API_CONTAINER_NAME "API container name" tirupur-connect-api
  prompt_setting "$DEPLOY_ENV" TRADES_WEB_CONTAINER_NAME "Web container name" tirupur-connect-web
  prompt_setting "$DEPLOY_ENV" TRADES_BIND_ADDRESS "Host bind address" 127.0.0.1
  prompt_setting "$DEPLOY_ENV" TRADES_API_HOST_PORT "API host port" 7320
  prompt_setting "$DEPLOY_ENV" TRADES_WEB_HOST_PORT "Web host port" 7330
  prompt_setting "$DEPLOY_ENV" DB_NAME "Application database name" tirupur_connect_db
}

prepare_runtime_environment() {
  local database_host redis_url
  ensure_secret "$RUNTIME_ENV" JWT_SECRET

  set_file_value "$RUNTIME_ENV" NODE_ENV production
  set_file_value "$RUNTIME_ENV" AUTH_MODE jwt
  set_file_value "$RUNTIME_ENV" DEV_AUTO_LOGIN 0
  set_file_value "$RUNTIME_ENV" REDIS_ENABLED 1
  set_file_value "$RUNTIME_ENV" DB_DRIVER mariadb
  database_host="$(file_value "$DEPLOY_ENV" TRADES_SHARED_MARIADB_CONTAINER_NAME cxapp-mariadb)"
  redis_url="$(file_value "$DEPLOY_ENV" REDIS_URL redis://cxapp-redis:6379/0)"
  set_file_value "$RUNTIME_ENV" DB_HOST "$database_host"
  set_file_value "$RUNTIME_ENV" DB_PORT 3306
  set_file_value "$RUNTIME_ENV" DB_USER "$(file_value "$DEPLOY_ENV" DB_USER)"
  set_file_value "$RUNTIME_ENV" DB_PASSWORD "$(file_value "$DEPLOY_ENV" DB_PASSWORD)"
  set_file_value "$RUNTIME_ENV" DB_NAME "$(file_value "$DEPLOY_ENV" DB_NAME)"
  set_file_value "$RUNTIME_ENV" REDIS_URL "$redis_url"
  set_file_value "$RUNTIME_ENV" STORAGE_ROOT storage/app
  set_file_value "$RUNTIME_ENV" PLATFORM_API_PORT \
    "$(file_value "$DEPLOY_ENV" TRADES_API_INTERNAL_PORT 7320)"
  set_file_value "$RUNTIME_ENV" PLATFORM_WEB_PORT \
    "$(file_value "$DEPLOY_ENV" TRADES_WEB_HOST_PORT 7330)"
  set_file_value "$RUNTIME_ENV" TRADES_DB_FRESH_ON_START 0
  set_file_value "$RUNTIME_ENV" TRADES_DB_RESET_CONFIRM ""
  set_file_value "$RUNTIME_ENV" TRADES_ALLOW_PRODUCTION_DB_RESET 0
  chmod 600 "$RUNTIME_ENV" 2>/dev/null || true
}

prepare_media_storage() {
  mkdir -p \
    "$ROOT_DIR/storage/app/public/catalog/categories" \
    "$ROOT_DIR/storage/app/public/catalog/subcategories" \
    "$ROOT_DIR/storage/app/public/catalog/products" \
    "$ROOT_DIR/storage/app/private/catalog"
}

ensure_runtime_environment_file() {
  if [[ ! -f "$RUNTIME_ENV" ]]; then
    cp "$RUNTIME_ENV_EXAMPLE" "$RUNTIME_ENV"
    chmod 600 "$RUNTIME_ENV" 2>/dev/null || true
    echo "Created runtime environment from .env.example: $RUNTIME_ENV"
  fi
}

configure_runtime_environment() {
  echo
  echo "Administrator settings"
  prompt_setting "$RUNTIME_ENV" INITIAL_ADMIN_NAME "Initial administrator name" Administrator
  prompt_setting "$RUNTIME_ENV" INITIAL_ADMIN_EMAIL \
    "Initial administrator email" admin@trades.in
  prompt_secret "$RUNTIME_ENV" INITIAL_ADMIN_PASSWORD "Initial administrator password"
}

validate_runtime_environment() {
  local key value
  for key in \
    DB_USER \
    DB_PASSWORD \
    DB_NAME \
    STORAGE_ROOT \
    REDIS_ENABLED \
    REDIS_URL \
    JWT_SECRET \
    INITIAL_ADMIN_EMAIL \
    INITIAL_ADMIN_PASSWORD \
    PLATFORM_API_URL \
    PLATFORM_WEB_ORIGIN \
    PLATFORM_WEB_HEALTH_URL; do
    [[ -n "$(file_value "$RUNTIME_ENV" "$key")" ]] || {
      echo "$key must be configured in $RUNTIME_ENV." >&2
      exit 78
    }
  done
  value="$(file_value "$RUNTIME_ENV" DB_USER)"
  [[ "$value" != root ]] || {
    echo "DB_USER must be a dedicated non-root account." >&2
    exit 78
  }
  [[ "$value" =~ ^[A-Za-z0-9_]+$ ]] || {
    echo "DB_USER may contain only letters, numbers, and underscores." >&2
    exit 78
  }
  value="$(file_value "$RUNTIME_ENV" DB_NAME)"
  [[ "$value" =~ ^[A-Za-z0-9_]+$ ]] || {
    echo "DB_NAME may contain only letters, numbers, and underscores." >&2
    exit 78
  }
}

container_is_running() {
  [[ "$(docker inspect --format '{{.State.Running}}' "$1" 2>/dev/null || true)" == true ]]
}

prepare_shared_infrastructure() {
  local mariadb redis network root_password redis_password shared_env encoded_password
  mariadb="$(file_value "$DEPLOY_ENV" TRADES_SHARED_MARIADB_CONTAINER_NAME cxapp-mariadb)"
  redis="$(file_value "$DEPLOY_ENV" TRADES_SHARED_REDIS_CONTAINER_NAME cxapp-redis)"
  network="$(file_value "$DEPLOY_ENV" TRADES_NETWORK cxapp-network)"
  shared_env="$(file_value "$DEPLOY_ENV" TRADES_SHARED_MARIADB_ENV_FILE)"
  if [[ -n "$shared_env" && "$shared_env" != /* ]]; then
    shared_env="$CONTAINER_DIR/$shared_env"
  fi
  if [[ -n "$shared_env" ]]; then
    [[ -f "$shared_env" ]] || {
      echo "CXApp deployment environment was not found: $shared_env" >&2
      exit 69
    }
    root_password="$(file_value "$shared_env" MARIADB_ROOT_PASSWORD)"
    redis_password="$(file_value "$shared_env" REDIS_PASSWORD)"
    network="$(file_value "$shared_env" CXAPP_DOCKER_NETWORK "$network")"
    [[ -n "$root_password" && -n "$redis_password" ]] || {
      echo "CXApp MARIADB_ROOT_PASSWORD and REDIS_PASSWORD are required in $shared_env." >&2
      exit 78
    }
    set_file_value "$DEPLOY_ENV" TRADES_SHARED_MARIADB_ROOT_PASSWORD "$root_password"
    set_file_value "$DEPLOY_ENV" TRADES_NETWORK "$network"
    encoded_password="$(node -e 'process.stdout.write(encodeURIComponent(process.argv[1]))' "$redis_password")"
    set_file_value "$DEPLOY_ENV" REDIS_URL "redis://:${encoded_password}@${redis}:6379/0"
    echo "Synchronized protected MariaDB and Redis settings from the CXApp deployment environment."
  fi
  safe_docker_name "$mariadb"
  container_is_running "$mariadb" || {
    echo "Existing MariaDB container is not running: $mariadb" >&2
    exit 69
  }
  safe_docker_name "$redis"
  container_is_running "$redis" || {
    echo "Existing Redis container is not running: $redis" >&2
    exit 69
  }
  if ! docker exec -e REDISCLI_AUTH="$redis_password" "$redis" redis-cli ping 2>/dev/null |
    grep -Fxq PONG; then
    echo "Existing Redis authentication or health check failed: $redis" >&2
    exit 69
  fi
  docker network inspect "$network" >/dev/null 2>&1 || {
    echo "Existing Docker network was not found: $network" >&2
    exit 69
  }
  root_password="$(file_value "$DEPLOY_ENV" TRADES_SHARED_MARIADB_ROOT_PASSWORD)"
  [[ -n "$root_password" ]] || {
    echo "Shared MariaDB root password is unavailable." >&2
    echo "Configure TRADES_SHARED_MARIADB_ROOT_PASSWORD in $DEPLOY_ENV." >&2
    exit 78
  }
}

configure_shared_infrastructure() {
  echo
  echo "Existing infrastructure settings"
  echo "Running containers:"
  docker ps --format '  {{.Names}} ({{.Image}})' || true
  echo "Available Docker networks:"
  docker network ls --format '  {{.Name}}' || true
  prompt_setting "$DEPLOY_ENV" TRADES_SHARED_MARIADB_CONTAINER_NAME \
    "CXApp MariaDB container name" cxapp-mariadb
  prompt_setting "$DEPLOY_ENV" TRADES_SHARED_REDIS_CONTAINER_NAME \
    "CXApp Redis container name" cxapp-redis
  prompt_setting "$DEPLOY_ENV" TRADES_NETWORK "CXApp Docker network" cxapp-network
  set_file_value "$DEPLOY_ENV" TRADES_NETWORK_EXTERNAL true
  prompt_setting "$DEPLOY_ENV" TRADES_SHARED_MARIADB_ENV_FILE \
    "CXApp protected deployment env" ../../cxapp/.container/deploy.env
}

compose() {
  TRADES_RUNTIME_ENV_FILE="$RUNTIME_ENV" docker compose \
    --env-file "$RUNTIME_ENV" \
    --env-file "$DEPLOY_ENV" \
    -f "$COMPOSE_FILE" "$@"
}

safe_docker_name() {
  [[ "$1" =~ ^[A-Za-z0-9][A-Za-z0-9_.-]*$ ]] || {
    echo "Unsafe Docker resource name: $1" >&2
    exit 78
  }
}

validate_port() {
  local port="$1"
  [[ "$port" =~ ^[0-9]+$ ]] && ((port >= 1 && port <= 65535))
}

host_port_available() {
  local bind_address="$1" port="$2"
  node -e '
    const server = require("node:net").createServer();
    server.unref();
    server.once("error", () => process.exit(1));
    server.listen(Number(process.argv[2]), process.argv[1], () => {
      server.close(() => process.exit(0));
    });
  ' "$bind_address" "$port"
}

container_publishes_port() {
  local container="$1" bind_address="$2" port="$3"
  docker container inspect "$container" >/dev/null 2>&1 || return 1
  docker port "$container" 2>/dev/null | grep -Eq "(^|[[:space:]])${bind_address}:${port}$"
}

ensure_available_host_port() {
  local key="$1" label="$2" container="$3" bind_address port replacement
  bind_address="$(file_value "$DEPLOY_ENV" TRADES_BIND_ADDRESS 127.0.0.1)"
  while true; do
    port="$(file_value "$DEPLOY_ENV" "$key")"
    validate_port "$port" || {
      read -r -p "$label must be between 1 and 65535. Enter a valid port: " replacement
      set_file_value "$DEPLOY_ENV" "$key" "$replacement"
      continue
    }
    if host_port_available "$bind_address" "$port" ||
      container_publishes_port "$container" "$bind_address" "$port"; then
      return
    fi
    echo "$label $bind_address:$port is already in use." >&2
    read -r -p "Choose another $label: " replacement
    set_file_value "$DEPLOY_ENV" "$key" "$replacement"
  done
}

validate_deploy_environment() {
  local key
  for key in \
    TRADES_COMPOSE_PROJECT \
    TRADES_API_CONTAINER_NAME \
    TRADES_WEB_CONTAINER_NAME \
    TRADES_NETWORK \
    TRADES_SHARED_MARIADB_CONTAINER_NAME \
    TRADES_SHARED_REDIS_CONTAINER_NAME; do
    safe_docker_name "$(file_value "$DEPLOY_ENV" "$key")"
  done
  ensure_available_host_port \
    TRADES_API_HOST_PORT \
    "API host port" \
    "$(file_value "$DEPLOY_ENV" TRADES_API_CONTAINER_NAME tirupur-connect-api)"
  ensure_available_host_port \
    TRADES_WEB_HOST_PORT \
    "Web host port" \
    "$(file_value "$DEPLOY_ENV" TRADES_WEB_CONTAINER_NAME tirupur-connect-web)"
}

sql_string() {
  printf '%s' "$1" | sed "s/'/''/g"
}

reconcile_database_user() {
  local container database user password root_password escaped_password
  container="$(file_value "$DEPLOY_ENV" TRADES_SHARED_MARIADB_CONTAINER_NAME cxapp-mariadb)"
  root_password="$(file_value "$DEPLOY_ENV" TRADES_SHARED_MARIADB_ROOT_PASSWORD)"
  database="$(file_value "$RUNTIME_ENV" DB_NAME)"
  user="$(file_value "$RUNTIME_ENV" DB_USER)"
  password="$(file_value "$RUNTIME_ENV" DB_PASSWORD)"
  escaped_password="$(sql_string "$password")"
  safe_docker_name "$container"

  if ! MSYS_NO_PATHCONV=1 docker exec -i -e MYSQL_PWD="$root_password" "$container" \
    mariadb --protocol=socket -uroot <<SQL
CREATE DATABASE IF NOT EXISTS \`$database\`
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER IF NOT EXISTS '$user'@'%' IDENTIFIED BY '$escaped_password';
ALTER USER '$user'@'%' IDENTIFIED BY '$escaped_password';
GRANT ALL PRIVILEGES ON \`$database\`.* TO '$user'@'%';
FLUSH PRIVILEGES;
SQL
  then
    echo "Could not reconcile the Tirupur Connect MariaDB application user." >&2
    echo "For reused data, verify MARIADB_ROOT_PASSWORD in $DEPLOY_ENV." >&2
    exit 78
  fi
}

connect_shared_infrastructure() {
  local network container
  network="$(file_value "$DEPLOY_ENV" TRADES_NETWORK cxapp-network)"
  container="$(file_value "$DEPLOY_ENV" TRADES_SHARED_MARIADB_CONTAINER_NAME cxapp-mariadb)"
  safe_docker_name "$network"
  docker network inspect "$network" >/dev/null 2>&1 || {
    echo "Existing Docker network was not found: $network" >&2
    exit 69
  }
  for container in \
    "$(file_value "$DEPLOY_ENV" TRADES_SHARED_MARIADB_CONTAINER_NAME cxapp-mariadb)" \
    "$(file_value "$DEPLOY_ENV" TRADES_SHARED_REDIS_CONTAINER_NAME cxapp-redis)"; do
    safe_docker_name "$container"
    if ! docker inspect --format \
      '{{range $name, $_ := .NetworkSettings.Networks}}{{$name}}{{println}}{{end}}' \
      "$container" | grep -Fxq "$network"; then
      docker network connect "$network" "$container"
      echo "Connected existing container $container to external network $network."
    fi
  done
}

require_command node
require_command docker
docker info >/dev/null 2>&1 || {
  echo "Docker Engine is not reachable." >&2
  exit 69
}
docker compose version >/dev/null 2>&1 || {
  echo "Docker Compose v2 is required." >&2
  exit 69
}

ensure_runtime_environment_file
prepare_media_storage
prepare_deploy_environment
configure_deploy_environment
configure_shared_infrastructure
prepare_shared_infrastructure
prepare_runtime_environment
validate_deploy_environment
configure_runtime_environment
validate_runtime_environment

database_mode="reuse existing MariaDB"
infrastructure_label="existing CXApp network, MariaDB, and Redis"

compose config --quiet

echo
echo "Tirupur Connect application deployment plan"
echo "  Runtime env: $RUNTIME_ENV"
echo "  Deploy env: $DEPLOY_ENV"
echo "  Source: self-contained Tirupur Connect monorepo"
echo "  Infrastructure: $infrastructure_label"
echo "  MariaDB data: $database_mode"
echo "  Images: internal Framework/UI -> Tirupur Connect API/Web"
echo "  Runtime: Tirupur Connect API/Web with selected MariaDB and existing Redis"
echo "  Excluded: CXApp applications, TMApp, Billing, DevKit, Mail, and Media"
read -r -p "Build and install only Tirupur Connect API and Web? [Y/n] " confirmation
case "${confirmation:-Y}" in
  y|Y|yes|Yes|YES) ;;
  *)
    echo "Setup cancelled before Docker changes."
    exit 0
    ;;
esac

compose build api web
compose run --rm --no-deps --user root api sh -c \
  'mkdir -p storage/app/public/catalog/categories storage/app/public/catalog/subcategories storage/app/public/catalog/products storage/app/private/catalog && chown -R node:node storage'
connect_shared_infrastructure
reconcile_database_user
compose up -d api web --no-build --no-deps --force-recreate --wait --wait-timeout 300

echo
echo "Tirupur Connect installation completed."
echo "Web: http://$(file_value "$DEPLOY_ENV" TRADES_BIND_ADDRESS 127.0.0.1):$(file_value "$DEPLOY_ENV" TRADES_WEB_HOST_PORT 7330)/"
echo "API health: http://$(file_value "$DEPLOY_ENV" TRADES_BIND_ADDRESS 127.0.0.1):$(file_value "$DEPLOY_ENV" TRADES_API_HOST_PORT 7320)/health"
