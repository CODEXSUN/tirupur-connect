#!/usr/bin/env node

import { execFileSync } from "node:child_process";
import { platform } from "node:os";
import { resolve } from "node:path";
import { createInterface } from "node:readline";
import { formatChangelogCommitSubject, readLatestVersionedChangelogEntry } from "./changelog.mjs";
import { bumpNextVersion } from "./version-bump.mjs";

const root = resolve(import.meta.dirname, "..");

async function main() {
  const dryRun = process.argv.includes("--dry-run");
  let entry = readLatestVersionedChangelogEntry(root);
  let defaultMessage = formatChangelogCommitSubject(entry);
  const files = git(["status", "--porcelain"], true).split(/\r?\n/u).filter(Boolean);
  console.log(`\n  Changelog version: ${entry.version}`);
  console.log(`  Commit subject:    ${defaultMessage}`);
  console.log(`  Uncommitted:       ${files.length} files\n`);
  files.forEach((file) => console.log(`    ${file}`));

  if (dryRun) {
    console.log(renderReviewBox(files.length, defaultMessage, entry.version));
    console.log("  Dry run only. No version bump, pull, commit, or push was performed.\n");
    return;
  }

  const message = await withPrompt(async (ask) => {
    console.log(renderReviewBox(files.length, defaultMessage, entry.version));
    if (isYes(await ask("  Bump next version before commit? [y/N]: "))) {
      const title =
        (await ask("  Version title [version update]: ", "version update")).trim() ||
        "version update";
      const bump = bumpNextVersion(root, title);
      entry = readLatestVersionedChangelogEntry(root);
      defaultMessage = formatChangelogCommitSubject(entry);
      console.log(`\n  Bumped ${bump.currentVersion} -> ${bump.nextVersion}`);
      console.log(`  Commit subject: ${defaultMessage}\n`);
    }
    const subject =
      (await ask(`  Commit message [${defaultMessage}]: `, defaultMessage)).trim() ||
      defaultMessage;
    if (!isYes(await ask("  Continue with pull, commit, and push? [y/N]: ")))
      throw new Error("Cancelled.");
    return subject;
  });

  checkAndPull();
  console.log("  > git add -A");
  git(["add", "-A"]);
  console.log(`  > git commit -m "${message}"`);
  git(["commit", "-m", message]);
  console.log("  > git push");
  git(["push"]);
  console.log(`\n  Done - ${message}\n`);
}

function checkAndPull() {
  const upstream = gitQuiet(["rev-parse", "--abbrev-ref", "--symbolic-full-name", "@{upstream}"]);
  if (!upstream) return console.log("\n  No upstream branch found. Skipping pull.\n");
  console.log("\n  > git fetch");
  git(["-c", "maintenance.auto=false", "-c", "gc.auto=0", "fetch", "--quiet"]);
  const behind = Number(gitQuiet(["rev-list", "--count", `HEAD..${upstream}`]) || 0);
  if (!behind) return console.log("  Already up to date.\n");
  console.log(`  Branch is behind ${upstream} by ${behind} commit(s).`);
  git(["-c", "maintenance.auto=false", "-c", "gc.auto=0", "pull", "--rebase", "--autostash"]);
}

function git(args, silent = false) {
  return (
    execFileSync("git", args, {
      cwd: root,
      encoding: "utf8",
      stdio: silent ? ["ignore", "pipe", "inherit"] : "inherit"
    })?.trim() ?? ""
  );
}
function gitQuiet(args) {
  try {
    return git(args, true);
  } catch {
    return "";
  }
}
function isYes(value) {
  return ["y", "yes"].includes(value.trim().toLowerCase());
}
function renderReviewBox(fileCount, subject, version) {
  const rows = [
    "GitHub Commit Review",
    `Version: ${version}`,
    `Subject: ${subject}`,
    `Files: ${fileCount}`
  ];
  const width = Math.max(...rows.map((row) => row.length)) + 4;
  const border = `+${"-".repeat(width)}+`;
  return ["", border, ...rows.map((row) => `| ${row.padEnd(width - 2)} |`), border, ""].join("\n");
}

async function withPrompt(callback) {
  if (!process.stdin.isTTY && platform() === "win32") return callback(askWindowsModal);
  if (!process.stdin.isTTY)
    throw new Error(
      "Interactive terminal input is required for github:now. Run it from a terminal that accepts input."
    );
  const readline = createInterface({ input: process.stdin, output: process.stdout });
  try {
    return await callback(
      (question, defaultValue = "") =>
        new Promise((resolveAnswer) =>
          readline.question(question, (answer) => resolveAnswer(answer || defaultValue))
        )
    );
  } finally {
    readline.close();
  }
}

function askWindowsModal(question, defaultValue = "") {
  const confirmation = /\[y\/N\]:\s*$/iu.test(question);
  const script = confirmation
    ? [
        "Add-Type -AssemblyName System.Windows.Forms",
        `$answer = [System.Windows.Forms.MessageBox]::Show(${quotePowerShell(question.replace(/\s*\[y\/N\]:\s*$/iu, ""))}, 'Tirupur Connect GitHub Commit Review', 'YesNo', 'Question')`,
        "if ($answer -eq 'Yes') { 'yes' } else { 'no' }"
      ]
    : [
        "Add-Type -AssemblyName Microsoft.VisualBasic",
        `[Microsoft.VisualBasic.Interaction]::InputBox(${quotePowerShell(question)}, 'Tirupur Connect GitHub Commit Review', ${quotePowerShell(defaultValue)})`
      ];
  return execFileSync("powershell.exe", ["-NoProfile", "-STA", "-Command", script.join("; ")], {
    encoding: "utf8",
    windowsHide: false
  }).trim();
}
function quotePowerShell(value) {
  return `'${value.replaceAll("'", "''")}'`;
}

main().catch((error) => {
  console.error(`\n  Error: ${error.message}\n`);
  process.exit(1);
});
