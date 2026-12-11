import { copyFile } from "node:fs/promises";
import { resolve } from "node:path";
import { tmpdir } from "node:os";
import { spawn } from "node:child_process";

const environment = { ...process.env };

if (process.platform === "win32") {
  const temporaryDirectory = tmpdir();
  const esbuildPath = resolve(temporaryDirectory, "astro-esbuild-bin.exe");
  const pagefindPath = resolve(temporaryDirectory, "astro-pagefind-bin.exe");
  await copyFile(resolve("node_modules/@esbuild/win32-x64/esbuild.exe"), esbuildPath);
  await copyFile(resolve("node_modules/@pagefind/windows-x64/bin/pagefind_extended.exe"), pagefindPath);
  environment.ESBUILD_BINARY_PATH = esbuildPath;
  environment.PAGEFIND_EXTENDED_BINARY_PATH = pagefindPath;
}

const astro = spawn(process.execPath, ["node_modules/astro/bin/astro.mjs", "build"], {
  env: environment,
  stdio: "inherit",
});

astro.on("exit", (code, signal) => {
  process.exitCode = code ?? (signal ? 1 : 0);
});