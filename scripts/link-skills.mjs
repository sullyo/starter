import { existsSync, lstatSync, mkdirSync, readdirSync, rmSync, symlinkSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const source = join(root, ".agents/skills");
const links = join(root, ".claude/skills");

if (existsSync(source)) {
  mkdirSync(links, { recursive: true });
  for (const name of readdirSync(links)) {
    const link = join(links, name);
    if (lstatSync(link).isSymbolicLink() && !existsSync(link)) rmSync(link);
  }
  for (const entry of readdirSync(source, { withFileTypes: true })) {
    if (!entry.isDirectory() || existsSync(join(links, entry.name))) continue;
    const windows = process.platform === "win32";
    const target = windows ? join(source, entry.name) : `../../.agents/skills/${entry.name}`;
    symlinkSync(target, join(links, entry.name), windows ? "junction" : "dir");
  }
}
