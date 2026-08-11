import { existsSync } from "node:fs";
import { lstat, mkdir, readlink, symlink } from "node:fs/promises";
import { dirname, join, resolve, sep } from "node:path";
import { env } from "../../env.js";

export function workspaceRoot() {
  let current = process.cwd();

  for (let depth = 0; depth < 8; depth += 1) {
    if (
      existsSync(join(current, "assist", "AGENT-GUIDE.md")) &&
      existsSync(join(current, "package.json"))
    ) {
      return current;
    }
    const parent = dirname(current);
    if (parent === current) break;
    current = parent;
  }

  throw new Error("Tirupur Connect workspace root could not be located.");
}

export function appStorageRoot() {
  return resolve(workspaceRoot(), env.STORAGE_ROOT);
}

export function appPublicStorageRoot() {
  return join(appStorageRoot(), "public");
}

export function appPrivateStorageRoot() {
  return join(appStorageRoot(), "private");
}

export type CatalogMediaCollection = "categories" | "subcategories" | "products";

export function catalogMediaStorageRoot(collection: CatalogMediaCollection) {
  return join(appPublicStorageRoot(), "catalog", collection);
}

export function catalogMediaPublicPath(collection: CatalogMediaCollection, fileName: string) {
  return `/storage/catalog/${collection}/${fileName}`;
}

export async function ensureCategoryMediaStorage() {
  await Promise.all(
    (["categories", "subcategories", "products"] as const).map((collection) =>
      mkdir(catalogMediaStorageRoot(collection), { recursive: true })
    )
  );
  await mkdir(join(appPrivateStorageRoot(), "catalog"), { recursive: true });
  return ensurePublicStorageLink();
}

export function resolveInsideCatalogMedia(collection: CatalogMediaCollection, fileName: string) {
  const base = resolve(catalogMediaStorageRoot(collection));
  const target = resolve(base, fileName);
  if (target !== base && !target.startsWith(`${base}${sep}`)) {
    throw new Error("Category media path cannot leave its storage root.");
  }
  return target;
}

async function ensurePublicStorageLink() {
  const source = appPublicStorageRoot();
  const link = resolve(workspaceRoot(), "src", "platform", "web", "public", "storage");
  await mkdir(dirname(link), { recursive: true });

  let existing;
  try {
    existing = await lstat(link);
  } catch (error) {
    if (!isFileNotFound(error)) throw error;
    await symlink(source, link, process.platform === "win32" ? "junction" : "dir");
    return { link, source, status: "created" } as const;
  }

  if (!existing.isSymbolicLink()) {
    throw new Error(`Public storage binding exists but is not a symbolic link: ${link}`);
  }
  const linkedSource = resolve(dirname(link), await readlink(link));
  if (linkedSource !== resolve(source)) {
    throw new Error(`Public storage binding points to ${linkedSource} instead of ${source}.`);
  }
  return { link, source, status: "linked" } as const;
}

function isFileNotFound(error: unknown) {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code?: unknown }).code === "ENOENT"
  );
}
