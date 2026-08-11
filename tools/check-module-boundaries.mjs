import { existsSync, readFileSync, readdirSync } from "node:fs";
import { extname, join, relative, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const apiModules = resolve(root, "src/platform/api/src/modules");
const webModules = resolve(root, "src/platform/web/src/modules");
const allowed = new Set([
  "audit-log",
  "business-directory",
  "business-verification",
  "category-media",
  "client-engagement",
  "connect-marketplace",
  "permission",
  "product-category",
  "product-subcategory",
  "product",
  "role",
  "role-permission",
  "search-alert",
  "sourcing-requirement",
  "supplier",
  "supplier-contact-request",
  "user",
  "user-role"
]);
const failures = [];

for (const moduleRoot of [apiModules, webModules]) {
  for (const entry of readdirSync(moduleRoot, { withFileTypes: true })) {
    if (entry.isDirectory() && !allowed.has(entry.name)) {
      failures.push(`unexpected module directory: ${relative(root, join(moduleRoot, entry.name))}`);
    }
  }
}

for (const name of [...allowed].filter(
  (name) =>
    !["audit-log", "category-media", "client-engagement", "connect-marketplace"].includes(name)
)) {
  if (!existsSync(join(apiModules, name, "index.ts")))
    failures.push(`API ${name}: missing index.ts`);
  if (!existsSync(join(webModules, name, "index.ts")))
    failures.push(`Web ${name}: missing index.ts`);
}
if (!existsSync(join(webModules, "connect-marketplace", "index.ts"))) {
  failures.push("Web connect-marketplace: missing index.ts");
}
if (!existsSync(join(webModules, "client-engagement", "index.ts"))) {
  failures.push("Web client-engagement: missing index.ts");
}

const fullAsyncApiModules = [
  "business-directory",
  "business-verification",
  "search-alert",
  "sourcing-requirement",
  "supplier-contact-request"
];
for (const name of fullAsyncApiModules) {
  for (const role of [
    "events",
    "migration",
    "module",
    "repository",
    "routes",
    "seed",
    "service",
    "sync",
    "types",
    "worker"
  ]) {
    if (!existsSync(join(apiModules, name, `${name}.${role}.ts`)))
      failures.push(`API ${name}: missing owned ${role} role`);
  }
}

for (const name of [
  "product-category",
  "product-subcategory",
  "product",
  "business-directory",
  "business-verification",
  "search-alert",
  "sourcing-requirement",
  "supplier",
  "supplier-contact-request"
]) {
  for (const role of ["hooks", "schema", "services", "types", "workspace"]) {
    if (
      !existsSync(join(webModules, name, `${name}.${role}.tsx`)) &&
      !existsSync(join(webModules, name, `${name}.${role}.ts`))
    )
      failures.push(`Web ${name}: missing owned ${role} role`);
  }
}

for (const file of sourceFiles(resolve(root, "src/platform"))) {
  const source = readFileSync(file, "utf8");
  if (/@codexsun\/core|modules\/(?:app-registry|subscription|plan|entitlement)/u.test(source)) {
    failures.push(`${relative(root, file)}: imports a removed product/platform boundary`);
  }
}

if (failures.length) {
  console.error(`Module boundary check failed:\n${failures.map((item) => `- ${item}`).join("\n")}`);
  process.exit(1);
}
console.info(
  "Module boundary check passed: Platform identity and Tirupur Connect B2B modules only."
);

function sourceFiles(directory) {
  const files = [];
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...sourceFiles(path));
    else if ([".ts", ".tsx"].includes(extname(entry.name))) files.push(path);
  }
  return files;
}
