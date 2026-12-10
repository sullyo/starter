import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";

const root = new URL("..", import.meta.url).pathname;
const at = (path) => root + path;

const output = (command, args) => {
  try {
    return execFileSync(command, args, { cwd: root, stdio: ["ignore", "pipe", "ignore"] })
      .toString()
      .trim();
  } catch {
    return null;
  }
};

const envHas = (path, name) =>
  existsSync(at(path)) && new RegExp(`^${name}=.+`, "m").test(readFileSync(at(path), "utf8"));

const checks = [
  {
    name: "Node 22 or newer",
    ok: Number(process.versions.node.split(".")[0]) >= 22,
    fix: "Install the current Node LTS from nodejs.org."
  },
  {
    name: "pnpm installed",
    ok: output("pnpm", ["--version"]) !== null,
    fix: "Run: corepack enable"
  },
  {
    name: "Dependencies installed",
    ok: existsSync(at("node_modules")),
    fix: "Run: pnpm install"
  },
  {
    name: "GitHub remote set",
    ok: Boolean(output("git", ["remote", "get-url", "origin"])),
    fix: "Create the GitHub repo (setup skill, step 2)."
  },
  {
    name: "Convex connected locally",
    ok: envHas("packages/backend/.env.local", "CONVEX_DEPLOYMENT"),
    fix: "Run: pnpm backend (setup skill, step 3)."
  },
  {
    name: "Site knows the Convex URL",
    ok: envHas("apps/web/.env.local", "NEXT_PUBLIC_CONVEX_URL"),
    fix: "Copy CONVEX_URL from packages/backend/.env.local into apps/web/.env.local as NEXT_PUBLIC_CONVEX_URL."
  },
  {
    name: "Vercel project linked",
    ok: existsSync(at("apps/web/.vercel/project.json")) || existsSync(at(".vercel/project.json")),
    fix: "Link the Vercel project (setup skill, step 4)."
  }
];

for (const check of checks) {
  console.log(
    `${check.ok ? "ok  " : "todo"}  ${check.name}${check.ok ? "" : `  ->  ${check.fix}`}`
  );
}
