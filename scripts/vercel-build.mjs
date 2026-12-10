import { spawnSync } from "node:child_process";

const run = (command, args) => {
  const result = spawnSync(command, args, { stdio: "inherit", shell: false });
  if (result.status !== 0) process.exit(result.status ?? 1);
};

if (process.env.CONVEX_DEPLOY_KEY) {
  run("pnpm", [
    "--filter",
    "@workspace/backend",
    "exec",
    "convex",
    "deploy",
    "--cmd",
    "pnpm --filter web build",
    "--cmd-url-env-var-name",
    "NEXT_PUBLIC_CONVEX_URL"
  ]);
} else {
  console.log("CONVEX_DEPLOY_KEY is not set: building the site without deploying Convex.");
  run("pnpm", ["--filter", "web", "build"]);
}
