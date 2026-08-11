import { readFileSync } from "node:fs";
import { join } from "node:path";

export const CHANGELOG_PATH = join("assist", "documentation", "CHANGELOG.md");

export function parseLatestVersionedChangelogEntry(content) {
  const match = content.match(
    /^### \[v\s+(\d+)\.(\d+)\.(\d+)\]\s+\d{4}-\d{2}-\d{2}(?:\s+(?:[1-9]|1[0-2]):[0-5]\d\s+(?:am|pm))?\s+-\s+(.+)$/mu
  );
  if (!match)
    throw new Error(`Could not read latest versioned changelog entry from ${CHANGELOG_PATH}.`);
  return {
    reference: Number.parseInt(match[3], 10),
    title: match[4].trim(),
    version: `${match[1]}.${match[2]}.${match[3]}`
  };
}

export function readLatestVersionedChangelogEntry(rootDir) {
  return parseLatestVersionedChangelogEntry(readFileSync(join(rootDir, CHANGELOG_PATH), "utf8"));
}

export function formatChangelogCommitSubject(entry) {
  return `#${entry.reference} - ${entry.title}`;
}
