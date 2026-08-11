#!/usr/bin/env node

import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = resolve(import.meta.dirname, "..");
const CHANGELOG_FILE = join("assist", "documentation", "CHANGELOG.md");

export function findWorkspacePackageFiles(rootDir) {
  const rootPackagePath = resolve(rootDir, "package.json");
  const rootPackage = JSON.parse(readFileSync(rootPackagePath, "utf8"));
  const files = new Set([rootPackagePath]);
  for (const pattern of rootPackage.workspaces ?? []) {
    let directories = [rootDir];
    for (const part of pattern.split(/[\\/]/u).filter(Boolean)) {
      directories = directories.flatMap((directory) => {
        if (part !== "*") {
          const candidate = join(directory, part);
          return existsSync(candidate) && statSync(candidate).isDirectory() ? [candidate] : [];
        }
        if (!existsSync(directory)) return [];
        return readdirSync(directory, { withFileTypes: true })
          .filter((entry) => entry.isDirectory())
          .map((entry) => join(directory, entry.name));
      });
    }
    for (const directory of directories) {
      const packagePath = join(directory, "package.json");
      if (existsSync(packagePath)) files.add(packagePath);
    }
  }
  return [...files].sort();
}

export function bumpNextVersion(rootDir, title = "version update", options = {}) {
  const packageFiles = findWorkspacePackageFiles(rootDir);
  const currentVersion = String(readJson(resolve(rootDir, "package.json")).version);
  const nextVersion = bumpPatch(currentVersion);
  const databaseUpdate = resolveDatabaseUpdate(rootDir, options.databaseUpdate);
  for (const file of packageFiles) updatePackageVersion(file, currentVersion, nextVersion);
  updatePackageLock(
    resolve(rootDir, "package-lock.json"),
    rootDir,
    packageFiles,
    currentVersion,
    nextVersion
  );
  updateChangelog(rootDir, nextVersion, title, databaseUpdate);
  return {
    currentVersion,
    databaseUpdate,
    nextVersion,
    reference: Number(nextVersion.split(".")[2]),
    title
  };
}

export function bumpPatch(version) {
  const match = /^(\d+)\.(\d+)\.(\d+)$/u.exec(version);
  if (!match) throw new Error(`Unsupported version format: ${version}`);
  return `${match[1]}.${match[2]}.${Number(match[3]) + 1}`;
}

function updatePackageVersion(file, currentVersion, nextVersion) {
  const pkg = readJson(file);
  pkg.version = nextVersion;
  updateInternalDependencyRanges(pkg, currentVersion, nextVersion);
  writeJson(file, pkg);
}

function updateInternalDependencyRanges(pkg, currentVersion, nextVersion) {
  for (const field of [
    "dependencies",
    "devDependencies",
    "peerDependencies",
    "optionalDependencies"
  ]) {
    for (const [name, value] of Object.entries(pkg[field] ?? {})) {
      if (
        (name.startsWith("@tirupur-connect/") || name.startsWith("@codexsun/")) &&
        (value === currentVersion || value === `^${currentVersion}`)
      ) {
        pkg[field][name] = value.startsWith("^") ? `^${nextVersion}` : nextVersion;
      }
    }
  }
}

function updatePackageLock(file, rootDir, packageFiles, currentVersion, nextVersion) {
  if (!existsSync(file)) return;
  const lock = readJson(file);
  const workspacePaths = new Set(
    packageFiles.map((filePath) => relative(rootDir, dirname(filePath)).replaceAll("\\", "/"))
  );
  if (lock.version === currentVersion) lock.version = nextVersion;
  for (const [lockPath, pkg] of Object.entries(lock.packages ?? {})) {
    if (pkg && typeof pkg === "object") {
      if (pkg.version === currentVersion && (lockPath === "" || workspacePaths.has(lockPath)))
        pkg.version = nextVersion;
      updateInternalDependencyRanges(pkg, currentVersion, nextVersion);
    }
  }
  writeJson(file, lock);
}

function updateChangelog(rootDir, nextVersion, title, databaseUpdate) {
  const file = resolve(rootDir, CHANGELOG_FILE);
  let content = readFileSync(file, "utf8")
    .replace(/Current version: .*/u, `Current version: ${nextVersion}`)
    .replace(/Release tag: .*/u, `Release tag: v-${nextVersion}`)
    .replace(/Changelog label: .*/u, `Changelog label: v ${nextVersion}`);
  const entry = [
    `## v-${nextVersion}`,
    "",
    `### [v ${nextVersion}] ${formatLocalTimestamp(new Date())} - ${title}`,
    "",
    "#### Database Changes",
    "",
    `- Database update: ${databaseUpdate.hasUpdate ? "Yes" : "No"} (${databaseUpdate.mode}).`,
    "",
    "#### App Codebase Changes",
    "",
    `- Bumped workspace version to ${nextVersion}.`,
    ""
  ].join("\n");
  const marker = content.indexOf("## v-");
  const insertAt = marker < 0 ? content.length : marker;
  writeFileSync(file, `${content.slice(0, insertAt)}${entry}\n${content.slice(insertAt)}`, "utf8");
}

function formatLocalTimestamp(date) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(date);
  const time = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    hour: "numeric",
    minute: "2-digit",
    hour12: true
  })
    .format(date)
    .toLowerCase();
  return `${parts} ${time}`;
}

function resolveDatabaseUpdate(rootDir, requested) {
  if (typeof requested === "boolean") return { hasUpdate: requested, mode: "manual" };
  const changed = execFileSync("git", ["diff", "--name-only", "HEAD", "--"], {
    cwd: rootDir,
    encoding: "utf8"
  });
  const hasUpdate = changed
    .split(/\r?\n/u)
    .some((file) =>
      /(?:\/migrations\/|\/database\/|\/src\/db\/|\.schema\.ts$|\.migration\.ts$)/u.test(
        file.replaceAll("\\", "/").toLowerCase()
      )
    );
  return { hasUpdate, mode: "auto-check" };
}

function readJson(file) {
  return JSON.parse(readFileSync(file, "utf8"));
}
function writeJson(file, value) {
  writeFileSync(file, `${JSON.stringify(value, null, 2)}\n`, "utf8");
}

function parseDatabaseUpdate(argv) {
  if (argv.some((arg) => ["--database-update", "--db-update", "--db"].includes(arg))) return true;
  if (argv.some((arg) => ["--no-database-update", "--no-db-update", "--no-db"].includes(arg)))
    return false;
  return undefined;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const argv = process.argv.slice(2);
  const titleIndex = argv.findIndex((arg) => arg === "--title" || arg === "-t");
  const title = titleIndex < 0 ? "version update" : (argv[titleIndex + 1] ?? "version update");
  const result = bumpNextVersion(ROOT, title, { databaseUpdate: parseDatabaseUpdate(argv) });
  console.log(`Bumped ${result.currentVersion} -> ${result.nextVersion}`);
  console.log(
    `Database update: ${result.databaseUpdate.hasUpdate ? "yes" : "no"} (${result.databaseUpdate.mode})`
  );
}
