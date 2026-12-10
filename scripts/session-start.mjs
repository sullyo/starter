import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";

const root = new URL("..", import.meta.url).pathname;
const run = (command, args) => spawnSync(command, args, { cwd: root, stdio: "ignore" });

if (!existsSync(root + "node_modules")) {
  run("corepack", ["enable"]);
  run("pnpm", ["install"]);
}

spawnSync("node", [root + "scripts/doctor.mjs"], { cwd: root, stdio: "inherit" });
