// Copies src/ to dist/ and stamps the build, so you can tell what is live.
import { cpSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const { version } = JSON.parse(readFileSync("package.json", "utf8"));
const commit = process.env.COMMIT_SHA || "local";

rmSync("dist", { recursive: true, force: true });
cpSync("src", "dist", { recursive: true });
writeFileSync("dist/version.json", JSON.stringify({ version, commit }) + "\n");

console.log(`Built v${version} (${commit})`);
