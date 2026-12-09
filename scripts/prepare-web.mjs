import { mkdir, copyFile } from "node:fs/promises";

await mkdir("web-dist", { recursive: true });
for (const file of ["index.html", "sticky.html", "manifest.webmanifest", "sw.js", "icon.svg"]) {
  await copyFile(file, `web-dist/${file}`);
}
console.log("Prepared Simple Notes web files for Tauri.");
