#!/usr/bin/env node
import { execFile } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { promisify } from "node:util";

const run = promisify(execFile);
const script = JSON.parse(await readFile("src/simulator/data/scripts/qarz.json", "utf8"));
const outDir = "public/audio/qarz-nizosi";
await mkdir(outDir, { recursive: true });

const manifestPath = `${outDir}/manifest.json`;
const manifest = existsSync(manifestPath) ? JSON.parse(await readFile(manifestPath, "utf8")) : {};

const VOICE_MAP = {
  judge: "uz-UZ-SardorNeural",
  clerk: "uz-UZ-SardorNeural",
  lawyer: "uz-UZ-MadinaNeural",
  otabek: "uz-UZ-SardorNeural",
  jamshid: "uz-UZ-SardorNeural"
};

const entries = Object.entries(script.lines);
console.log(`qarz-nizosi uchun ${entries.length} ta gap sintez qilinmoqda...`);

for (let i = 0; i < entries.length; i++) {
  const [id, line] = entries[i];
  const outM4a = `${outDir}/${id}.m4a`;
  if (existsSync(outM4a)) {
    console.log(`[${i + 1}/${entries.length}] · ${id} (mavjud)`);
    continue;
  }

  const voice = VOICE_MAP[line.voice] || "uz-UZ-SardorNeural";
  const tempTxt = `/tmp/${id}_text.txt`;
  const tempMp3 = `/tmp/${id}.mp3`;

  try {
    await writeFile(tempTxt, line.text);
    await run("edge-tts", ["--voice", voice, "-f", tempTxt, "--write-media", tempMp3]);
    await run("/usr/bin/afconvert", ["-f", "m4af", "-d", "aac", "-b", "64000", tempMp3, outM4a]);
    manifest[id] = { voice: line.voice, voiceId: voice, provider: "edge-tts" };
    console.log(`[${i + 1}/${entries.length}] ✓ ${id} (${line.voice}) yaratildi`);
  } catch (err) {
    console.error(`[${i + 1}/${entries.length}] ✗ ${id} xatolik:`, err.message);
  } finally {
    if (existsSync(tempTxt)) await rm(tempTxt);
    if (existsSync(tempMp3)) await rm(tempMp3);
  }
}

await writeFile(manifestPath, JSON.stringify(manifest, null, 2));
console.log("qarz-nizosi audiolari to'liq tayyor!");
