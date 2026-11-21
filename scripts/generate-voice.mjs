#!/usr/bin/env node
/**
 * Ssenariy gaplarini VoiceLab orqali oldindan ovozga aylantiradi.
 *
 *   node --env-file=.env scripts/generate-voice.mjs [caseId] [--force]
 *
 * Natija: public/audio/<caseId>/<lineId>.m4a  (+ manifest.json)
 * Kalit (VOICELAB_API_KEY) faqat shu skriptda ishlatiladi — brauzerga chiqmaydi.
 */
import { VoiceLab } from "@voicelab/sdk";
import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { promisify } from "node:util";

const run = promisify(execFile);
const caseId = process.argv[2] && !process.argv[2].startsWith("--") ? process.argv[2] : "telefon";
const force = process.argv.includes("--force");

const apiKey = process.env.VOICELAB_API_KEY;
if (!apiKey) {
  console.error("VOICELAB_API_KEY topilmadi (.env)");
  process.exit(1);
}

const script = JSON.parse(await readFile(`src/data/scripts/${caseId}.json`, "utf8"));
const outDir = `public/audio/${caseId}`;
await mkdir(outDir, { recursive: true });

const manifestPath = `${outDir}/manifest.json`;
const manifest = existsSync(manifestPath) ? JSON.parse(await readFile(manifestPath, "utf8")) : {};
const vl = new VoiceLab({ apiKey, timeoutMs: 120_000 });

const entries = Object.entries(script.lines);
let done = 0;
let failed = 0;

async function synth(id, line) {
  const voice = script.voices[line.voice];
  const hash = createHash("sha1").update(`${voice.voiceId}|${voice.speed}|${line.text}`).digest("hex").slice(0, 12);
  const out = `${outDir}/${id}.m4a`;
  if (!force && manifest[id]?.hash === hash && existsSync(out)) return "skip";

  const speech = await vl.tts.synthesize({ text: line.text, language: "uz", voiceId: voice.voiceId, speed: voice.speed });
  const wav = `${outDir}/${id}.wav`;
  await writeFile(wav, new Uint8Array(speech.audio));
  // macOS afconvert: WAV → AAC (m4a), ~10x kichikroq
  await run("afconvert", ["-f", "m4af", "-d", "aac", "-b", "64000", wav, out]);
  await rm(wav);
  manifest[id] = { hash, voice: line.voice, durationMs: speech.durationMs ?? null };
  return "ok";
}

// 3 ta parallel so'rov — tezroq, lekin API'ni bosib yubormaydi
const queue = [...entries];
async function worker() {
  while (queue.length) {
    const [id, line] = queue.shift();
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const r = await synth(id, line);
        done++;
        console.log(`${r === "skip" ? "·" : "✓"} ${id} (${done}/${entries.length})`);
        break;
      } catch (err) {
        if (attempt === 3) {
          failed++;
          console.error(`✗ ${id}: ${err?.message ?? err}`);
        } else await new Promise((r) => setTimeout(r, 1500 * attempt));
      }
    }
  }
}
await Promise.all([worker(), worker(), worker()]);
await writeFile(manifestPath, JSON.stringify(manifest, null, 2));
console.log(`\nTayyor: ${done} ta, xato: ${failed} ta → ${outDir}`);
