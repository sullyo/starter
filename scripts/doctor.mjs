import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";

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

const mobile = existsSync(at("apps/mobile/app.json"));
const started = !/name: "Starter"/.test(readFileSync(at("apps/web/lib/site.ts"), "utf8"));

const checks = [
  {
    name: "Project named",
    ok: started,
    fix: 'Not started yet. When the owner says "start", use the start skill.'
  },
  {
    name: "Node 24 or newer",
    ok: Number(process.versions.node.split(".")[0]) >= 24,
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
    name: "Skills linked for Claude",
    ok: readdirSync(at(".agents/skills")).every((skill) =>
      existsSync(at(`.claude/skills/${skill}/SKILL.md`))
    ),
    fix: "Run: node scripts/link-skills.mjs"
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

if (mobile) {
  checks.push(
    {
      name: "Phone app knows the Convex URL",
      ok: envHas("apps/mobile/.env.local", "EXPO_PUBLIC_CONVEX_URL"),
      fix: "Copy CONVEX_URL from packages/backend/.env.local into apps/mobile/.env.local as EXPO_PUBLIC_CONVEX_URL."
    },
    {
      name: "iPhone simulator tools installed",
      ok: process.platform === "darwin" && output("xcrun", ["simctl", "help"]) !== null,
      fix: "Needs a Mac with Xcode from the App Store. Without one, build in the cloud (mobile skill)."
    },
    {
      name: "Phone app linked to Expo",
      ok: Boolean(
        JSON.parse(readFileSync(at("apps/mobile/app.json"), "utf8")).expo.extra?.eas?.projectId
      ),
      fix: "Only needed for TestFlight and the App Store (mobile skill, step 3)."
    }
  );
}

for (const check of checks) {
  console.log(
    `${check.ok ? "ok  " : "todo"}  ${check.name}${check.ok ? "" : `  ->  ${check.fix}`}`
  );
}
