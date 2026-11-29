// Copies the built landing page into ../app (the folder Cloudflare Pages serves),
// leaving the study app (app/app), icons and the tracker's status.json alone.
import { cpSync, rmSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

const dist = fileURLToPath(new URL("../dist/", import.meta.url));
const out = fileURLToPath(new URL("../../app/", import.meta.url));
for (const name of ["index.html", "assets", "sw.js"]) rmSync(out + name, { recursive: true, force: true });
for (const name of readdirSync(dist)) cpSync(dist + name, out + name, { recursive: true });
console.log("Landing page copied to app/:", readdirSync(dist).join(", "));
