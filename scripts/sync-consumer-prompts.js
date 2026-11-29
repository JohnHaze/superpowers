import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const check = process.argv.includes("--check");
const outputs = [
  {
    source: "commands/activate-superpowers.md",
    target:
      "docs/examples/consumer-repo-slash-commands/prompts/activate-superpowers.prompt.md",
    name: "activate-superpowers",
    description: "Opt in to the Superpowers skill workflows for this session",
  },
  {
    source: "commands/deactivate-superpowers.md",
    target:
      "docs/examples/consumer-repo-slash-commands/prompts/deactivate-superpowers.prompt.md",
    name: "deactivate-superpowers",
    description: "Opt out of the Superpowers skill workflows for this session",
  },
  {
    source: "commands/superpowers-status.md",
    target:
      "docs/examples/consumer-repo-slash-commands/prompts/superpowers-status.prompt.md",
    name: "superpowers-status",
    description:
      "Report whether Superpowers is installed and active for this session",
  },
  //   {
  //     source: "commands/implement-feature.md",
  //     target:
  //       "docs/examples/consumer-repo-slash-commands/prompts/implement-feature.prompt.md",
  //     name: "implement-feature",
  //     description: "Implement a feature or bugfix from a Jira story",
  //   },
];

let stale = false;

for (const { source, target, name, description } of outputs) {
  const sourcePath = path.join(root, source);
  const targetPath = path.join(root, target);
  const contents = readFileSync(sourcePath, "utf8");
  const frontmatter = contents.match(/^---\r?\n[\s\S]*?\r?\n---(?:\r?\n)?/);

  if (!frontmatter) {
    throw new Error(`Missing YAML front matter in ${source}`);
  }

  const generated =
    `---\nname: ${name}\ndescription: ${description}\n---\n\n` +
    contents.slice(frontmatter[0].length);
  const existing = readFileSync(targetPath, "utf8");

  if (existing === generated) {
    continue;
  }

  stale = true;
  if (check) {
    console.error(
      `${target} is out of date; run node scripts/sync-consumer-prompts.js`,
    );
  } else {
    writeFileSync(targetPath, generated);
    console.log(`Updated ${target}`);
  }
}

if (check && stale) {
  process.exitCode = 1;
}
