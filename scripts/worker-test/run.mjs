// Run the Wrangler-packaged artifact inside workerd without an external listener.
import { execFileSync } from "node:child_process";
import { cp, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import workerd from "workerd";
import { unstable_readConfig } from "wrangler";
import "../prepare-worker-assets.mjs";

const config = unstable_readConfig({ config: "wrangler.jsonc" });
const temp = await mkdtemp(join(tmpdir(), "waleion-workerd-"));
const literal = JSON.stringify;
function app(name, secret) {
  const flags = config.compatibility_flags.map(flag => literal(flag)).join(", ");
  return `(name = "${name}", worker = (
    compatibilityDate = ${literal(config.compatibility_date)}, compatibilityFlags = [${flags}],
    modules = [(name = "worker.js", esModule = embed "worker.js")],
    bindings = [
      (name = "ASSETS", service = "assets"),
      (name = "WORKER_SELF_REFERENCE", service = "${name}"),
      (name = "GOOGLE_APPS_SCRIPT_URL", text = "https://script.google.com/macros/s/test/exec"),
      (name = "CONTACT_WEBHOOK_SECRET", text = "${secret}")
    ], globalOutbound = "fixture"))`;
}
try {
  execFileSync(process.execPath, ["node_modules/wrangler/bin/wrangler.js", "deploy", "--dry-run", "--outdir", temp], { stdio: "inherit" });
  await cp("scripts/check-worker.mjs", join(temp, "check-worker.mjs"));
  await cp("scripts/worker-test/checks.mjs", join(temp, "checks.mjs"));
  await cp("scripts/worker-test/apps-script.mjs", join(temp, "apps-script.mjs"));
  const runtime = `using Workerd = import "/workerd/workerd.capnp";
    const runtime :Workerd.Config = (services = [
      ${app("app", "local-fixture")}, ${app("unconfigured", "")},
      (name = "assets", disk = (path = ${literal(resolve(config.assets.directory))})),
      (name = "fixture", worker = (compatibilityDate = ${literal(config.compatibility_date)},
        modules = [(name = "apps-script.mjs", esModule = embed "apps-script.mjs")])),
      (name = "checks", worker = (compatibilityDate = ${literal(config.compatibility_date)},
        modules = [(name = "checks.mjs", esModule = embed "checks.mjs"), (name = "check-worker.mjs", esModule = embed "check-worker.mjs")],
        bindings = [(name = "APP", service = "app"), (name = "UNCONFIGURED", service = "unconfigured"), (name = "ASSETS", service = "assets")]))
    ]);`;
  await writeFile(join(temp, "runtime.capnp"), runtime);
  execFileSync(workerd.default, ["test", join(temp, "runtime.capnp")], { stdio: "inherit" });
} finally {
  await rm(temp, { recursive: true, force: true });
}
