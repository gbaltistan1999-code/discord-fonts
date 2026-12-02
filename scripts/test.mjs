// Runs `vitest run` with any extra arguments, e.g. `npm test -- lib/fonts.test.ts`.
//
// On Windows a terminal can start in "c:\..." (lowercase drive letter), for example VS Code or Git Bash.
// Vitest then loads two copies of itself and every test file fails with "Cannot read properties of undefined
// (reading 'config')". Starting Vitest from the "C:\..." spelling of the same paths avoids that.
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

/** Uppercase the drive letter on Windows, so every path agrees on one spelling. */
const upperDrive = (path) =>
  process.platform === "win32" ? path.replace(/^[a-z]:/, (drive) => drive.toUpperCase()) : path;

const cwd = upperDrive(process.cwd());
const vitest = upperDrive(
  join(dirname(createRequire(import.meta.url).resolve("vitest/package.json")), "vitest.mjs"),
);

const result = spawnSync(process.execPath, [vitest, "run", ...process.argv.slice(2)], {
  cwd,
  stdio: "inherit",
});
process.exit(result.status ?? 1);
