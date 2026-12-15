// Run from any directory. Resolve symlinks before deciding which Git tree to update.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, realpathSync } from "node:fs";

const root = realpathSync(new URL("../", import.meta.url));
const manifest = new URL("../version.json", import.meta.url);
const upstream = "https://raw.githubusercontent.com/CarGod/promo-style-library/main/version.json";
const install = "git clone https://github.com/CarGod/promo-style-library.git promo-style-library-latest";

function git(...args) {
  return execFileSync("git", args, {
    cwd: root, encoding: "utf8", timeout: 15000,
    stdio: ["ignore", "pipe", "pipe"],
    env: { ...process.env, GIT_TERMINAL_PROMPT: "0" }
  }).trim();
}

function version(info) {
  if (!/^\d+\.\d+\.\d+$/.test(info.version) || !Number.isInteger(info.style_count)) {
    throw new Error("Invalid version manifest");
  }
  return info.version.split(".").map(Number);
}

function manual(reason) {
  console.log("Manual update: " + reason + ". Clone into a new, unused directory and point your agent to it:");
  console.log(install);
}

async function compareManifest(local) {
  const response = await fetch(upstream, { signal: AbortSignal.timeout(8000) });
  if (!response.ok) throw new Error("Manifest unavailable");
  const remote = await response.json();
  const current = version(local);
  const next = version(remote);
  const diff = next.findIndex((part, i) => part !== current[i]);
  if ((diff >= 0 && next[diff] > current[diff]) || remote.style_count > local.style_count) {
    manual(`v${remote.version} available with ${remote.style_count} styles`);
  } else {
    console.log("No newer version or additional styles in the upstream manifest.");
  }
}

async function check() {
  const local = JSON.parse(readFileSync(manifest, "utf8"));
  version(local);
  console.log(`Local v${local.version} · ${local.style_count} styles`);

  // Copied skills often live inside a different project. Never pull that project.
  if (!existsSync(root + "/.git") ||
      ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE", "GIT_COMMON_DIR"].some(k => process.env[k])) {
    return compareManifest(local);
  }
  if (!git("remote").split("\n").includes("origin")) return compareManifest(local);
  const origin = git("remote", "get-url", "origin");
  if (!/^(?:https:\/\/github\.com\/|git@github\.com:)CarGod\/promo-style-library(?:\.git)?$/i.test(origin) ||
      realpathSync(git("rev-parse", "--show-toplevel")) !== root) {
    return compareManifest(local);
  }
  git("fetch", "--no-tags", "origin", "main");
  if (git("rev-parse", "HEAD") === git("rev-parse", "FETCH_HEAD")) {
    console.log("HEAD matches upstream main.");
    return;
  }
  if (git("branch", "--show-current") !== "main" || git("status", "--porcelain")) {
    return manual("local changes, detached HEAD or non-main branch");
  }
  if (git("rev-list", "--count", "FETCH_HEAD..HEAD") !== "0") {
    return manual("local commits or divergent history");
  }
  git("pull", "--ff-only", "--no-rebase", "origin", "main");
  console.log("Updated. Reload SKILL.md and styles/styles.json before selecting a recipe.");
}

try {
  await check();
} catch {
  console.error("Update check incomplete. Check network, Git access and version.json. Use local recipes without claiming they are current.");
  process.exitCode = 1;
}
