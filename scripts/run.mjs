import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const mode = process.argv[2] || "dev";

const targets = {
  dev: ["node_modules/vite/bin/vite.js", "dev"],
  build: ["node_modules/vite/bin/vite.js", "build"],
  preview: ["node_modules/vite/bin/vite.js", "preview"],
  typecheck: ["node_modules/typescript/bin/tsc", "-b"],
};

const args = targets[mode] || targets.dev;
const child = spawn(process.execPath, args, { cwd: root, stdio: "inherit" });
child.on("exit", (code) => process.exit(code ?? 0));
