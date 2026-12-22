import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { parseArgs } from "node:util";

const root = new URL("..", import.meta.url).pathname;
const at = (path) => root + path;

const { values } = parseArgs({
  options: {
    name: { type: "string" },
    about: { type: "string" },
    mobile: { type: "string" },
    "app-id": { type: "string" }
  }
});

const stop = (message) => {
  console.error(message);
  process.exit(1);
};

const name = values.name?.trim();
const about = values.about?.trim();
if (!name || !about || !["yes", "no"].includes(values.mobile)) {
  stop(
    'Usage: node scripts/start.mjs --name "Golden Hour" --about "Vintage watches, restored." --mobile yes|no [--app-id com.goldenhour.app]'
  );
}

const slug = name
  .normalize("NFKD")
  .replace(/[\u0300-\u036f]/g, "")
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-+|-+$/g, "");
if (!slug) stop("The name needs at least one letter or number from a to z.");

const compact = slug.replaceAll("-", "");
const identifier = /^[a-z]/.test(compact) ? compact : `app${compact}`;
const appId = values["app-id"] ?? `com.${identifier}.app`;
if (!/^[a-zA-Z][a-zA-Z0-9]*(\.[a-zA-Z][a-zA-Z0-9]*)+$/.test(appId)) {
  stop(`"${appId}" is not a valid app id. Use a form like com.goldenhour.app.`);
}

const wantsMobile = values.mobile === "yes";
const hasMobile = existsSync(at("apps/mobile/app.json"));
if (wantsMobile && !hasMobile) {
  stop('apps/mobile was removed. Bring it back first (mobile skill, "Add the app back").');
}

const readJson = (path) => JSON.parse(readFileSync(at(path), "utf8"));
const mobileScripts = {
  mobile: "pnpm --filter mobile start",
  "mobile:ios": "pnpm --filter mobile ios",
  "mobile:android": "pnpm --filter mobile android"
};
const writeJson = ({ path, value }) =>
  writeFileSync(at(path), `${JSON.stringify(value, null, 2)}\n`);

const sitePath = "apps/web/lib/site.ts";
const alreadyStarted = !/name: "Starter"/.test(readFileSync(at(sitePath), "utf8"));
if (alreadyStarted && !wantsMobile && hasMobile) {
  stop("This project already has a phone app with its own work in it. Nothing was changed.");
}

writeFileSync(
  at(sitePath),
  readFileSync(at(sitePath), "utf8")
    .replace(/^ {2}name:.*$/m, () => `  name: ${JSON.stringify(name)},`)
    .replace(/^ {2}description:.*$/m, () => `  description: ${JSON.stringify(about)},`)
);

writeFileSync(
  at("README.md"),
  readFileSync(at("README.md"), "utf8").replace(/^# .*$/m, () => `# ${name}`)
);

const manifest = readJson("package.json");
manifest.name = slug;
for (const [script, command] of Object.entries(mobileScripts)) {
  if (wantsMobile) manifest.scripts[script] = command;
  else delete manifest.scripts[script];
}
writeJson({ path: "package.json", value: manifest });

if (wantsMobile) {
  const app = readJson("apps/mobile/app.json");
  app.expo.name = name;
  app.expo.slug = slug;
  app.expo.scheme = identifier;
  app.expo.ios.bundleIdentifier = appId;
  app.expo.android.package = appId;
  writeJson({ path: "apps/mobile/app.json", value: app });
  rmSync(at("apps/mobile/ios"), { recursive: true, force: true });
  rmSync(at("apps/mobile/android"), { recursive: true, force: true });
} else if (hasMobile) {
  rmSync(at("apps/mobile"), { recursive: true, force: true });
  const lock = readJson("skills-lock.json");
  for (const [skill, { source }] of Object.entries(lock.skills)) {
    if (source !== "expo/skills") continue;
    rmSync(at(`.agents/skills/${skill}`), { recursive: true, force: true });
    rmSync(at(`.claude/skills/${skill}`), { recursive: true, force: true });
    delete lock.skills[skill];
  }
  writeJson({ path: "skills-lock.json", value: lock });
}

const run = (args) => {
  const result = spawnSync("pnpm", args, { cwd: root, stdio: "inherit" });
  if (result.status !== 0) process.exit(result.status ?? 1);
};
run(["install", "--no-frozen-lockfile"]);
run(["format"]);

console.log(
  `\n${name} is ready. Website: pnpm web${wantsMobile ? ". Phone app: pnpm mobile:ios" : ""}`
);
