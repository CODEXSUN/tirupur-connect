#!/usr/bin/env node

import { existsSync, readFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { findWorkspacePackageFiles } from "./version-bump.mjs";

const root = resolve(import.meta.dirname, "..");
const failures = [];
const rootVersion = String(readJson(join(root, "package.json")).version);

for (const file of findWorkspacePackageFiles(root)) {
  const version = String(readJson(file).version ?? "");
  if (version !== rootVersion)
    failures.push(`${relative(root, file)} version is ${version}; expected ${rootVersion}.`);
}

const lockPath = join(root, "package-lock.json");
if (existsSync(lockPath)) {
  const lock = readJson(lockPath);
  if (String(lock.version) !== rootVersion)
    failures.push(`package-lock.json version is ${lock.version}; expected ${rootVersion}.`);
  if (lock.packages?.[""]?.version && String(lock.packages[""].version) !== rootVersion) {
    failures.push(
      `package-lock root package version is ${lock.packages[""].version}; expected ${rootVersion}.`
    );
  }
}

const changelog = readFileSync(join(root, "assist", "documentation", "CHANGELOG.md"), "utf8");
for (const expected of [
  `Current version: ${rootVersion}`,
  `Release tag: v-${rootVersion}`,
  `Changelog label: v ${rootVersion}`,
  `## v-${rootVersion}`
]) {
  if (!changelog.includes(expected)) failures.push(`Changelog is missing: ${expected}`);
}

if (failures.length) {
  console.error(`Version check failed for ${rootVersion}:`);
  failures.forEach((failure) => console.error(`- ${failure}`));
  process.exit(1);
}
console.log(`Version check passed for ${rootVersion}.`);

function readJson(file) {
  return JSON.parse(readFileSync(file, "utf8"));
}
