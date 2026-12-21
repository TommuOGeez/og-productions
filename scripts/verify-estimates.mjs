import { spawnSync } from "node:child_process";

const outfile = "/tmp/ebike-estimate-test.mjs";

const build = spawnSync(
  "npx",
  [
    "esbuild",
    "src/ebike/lib/estimate.test.ts",
    "--bundle",
    "--platform=node",
    "--format=esm",
    "--external:node:*",
    `--outfile=${outfile}`,
  ],
  { stdio: "inherit" },
);

if (build.status !== 0) {
  process.exit(build.status ?? 1);
}

const test = spawnSync(process.execPath, ["--test", outfile], {
  stdio: "inherit",
});

process.exit(test.status ?? 1);
