import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const packageJsonPath = path.join(root, "package.json");
const changelogPath = path.join(root, "assist", "documentation", "CHANGELOG.md");
const command = process.argv[2];
const args = process.argv.slice(3);

if (!command || command === "show") {
  const pkg = JSON.parse(await readFile(packageJsonPath, "utf8"));
  console.log(`Tirupur Connect version ${pkg.version}`);
  process.exit(0);
}

if (command === "append") {
  await appendChangelogEntry({
    databaseUpdate: readArg("--database-update") ?? "No",
    note: readArg("--note") ?? "Updated Tirupur Connect foundation work.",
    title: readArg("--title") ?? "Foundation progress"
  });
  process.exit(0);
}

console.error(`Unknown version command: ${command}`);
process.exit(1);

function readArg(name) {
  const index = args.indexOf(name);
  return index < 0 ? undefined : args[index + 1];
}

async function appendChangelogEntry({ databaseUpdate, note, title }) {
  const pkg = JSON.parse(await readFile(packageJsonPath, "utf8"));
  const version = pkg.version;
  const sectionHeader = `## v-${version}`;
  const changelog = await readFile(changelogPath, "utf8");
  if (!changelog.includes(sectionHeader)) {
    throw new Error(`Current changelog section ${sectionHeader} does not exist.`);
  }
  const now = new Date();
  const date = new Intl.DateTimeFormat("en-CA", {
    day: "2-digit",
    month: "2-digit",
    timeZone: "Asia/Kolkata",
    year: "numeric"
  }).format(now);
  const time = new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    hour12: true,
    minute: "2-digit",
    timeZone: "Asia/Kolkata"
  })
    .format(now)
    .toLowerCase();
  const timestamp = `${date} ${time}`;
  const entry = [
    `### [v ${version}] ${timestamp} - ${title}`,
    "",
    "#### Database Changes",
    "",
    `- Database update: ${databaseUpdate}.`,
    "",
    "#### App Codebase Changes",
    "",
    `- ${note}`,
    ""
  ].join("\n");
  await writeFile(changelogPath, changelog.replace(sectionHeader, `${sectionHeader}\n\n${entry}`));
  console.log(`Appended changelog entry under ${sectionHeader}`);
}
