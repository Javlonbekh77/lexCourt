#!/usr/bin/env node
/**
 * ElevenLabs orqali qolgan audio ovozlarni oldindan sintez qiladi.
 * Natija: public/audio/<caseId>/<lineId>.m4a
 */
import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readdirSync } from "node:fs";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { promisify } from "node:util";

const run = promisify(execFile);
const apiKey = process.env.ELEVENLABS_API_KEY;
if (!apiKey) {
  console.error("ELEVENLABS_API_KEY topilmadi (.env)");
  process.exit(1);
}

const VOICE_MAP = {
  judge: "pNInz6obpgDQGcFmaJgB",   // Adam (Male - Deep / Authoritative)
  lawyer: "EXAVITQu4vr4xnSDxMaL",  // Bella/Sarah (Female - Articulate / Confident)
  clerk: "ErXwobaYiN019PkySvjV",   // Antoni (Male - Clear / Formal)
  bobur: "ErXwobaYiN019PkySvjV",   // Antoni (Male - Technical / Calm)
  manuel: "VR6AewLTigWG4xSOukaG",  // Arnold (Male - Friend / Youthful)
  malika: "FGY2WhTYpPnrIDTdsKH5",  // Laura (Female - Business / Manager)
  narrator: "ErXwobaYiN019PkySvjV"
};

const caseId = process.argv[2] || "telefon";
const force = process.argv.includes("--force");

const scriptPath = `src/simulator/data/scripts/${caseId}.json`;
if (!existsSync(scriptPath)) {
  console.error(`Ssenariy topilmadi: ${scriptPath}`);
  process.exit(1);
}

const script = JSON.parse(await readFile(scriptPath, "utf8"));
const outDir = `public/audio/${caseId}`;
await mkdir(outDir, { recursive: true });

const manifestPath = `${outDir}/manifest.json`;
const manifest = existsSync(manifestPath) ? JSON.parse(await readFile(manifestPath, "utf8")) : {};

const entries = Object.entries(script.lines).filter(([id]) => !id.startsWith("test_"));
console.log(`Jami ssenariy gaplari: ${entries.length}`);

let done = 0;
let skipped = 0;
let failed = 0;

async function synth(id, line) {
  const voiceId = VOICE_MAP[line.voice] || VOICE_MAP.judge;
  const outM4a = `${outDir}/${id}.m4a`;

  if (!force && existsSync(outM4a)) {
    skipped++;
    return "skip";
  }

  const hash = createHash("sha1").update(`${voiceId}|${line.text}`).digest("hex").slice(0, 12);
  const tempMp3 = `${outDir}/${id}_temp.mp3`;

  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
    method: "POST",
    headers: {
      "xi-api-key": apiKey,
      "Content-Type": "application/json",
      "Accept": "audio/mpeg"
    },
    body: JSON.stringify({
      text: line.text,
      model_id: "eleven_multilingual_v2",
      voice_settings: {
        stability: 0.5,
        similarity_boost: 0.75
      }
    })
  });

  if (!res.ok) {
    const errorBody = await res.text();
    throw new Error(`ElevenLabs error (${res.status}): ${errorBody}`);
  }

  const audioBytes = Buffer.from(await res.arrayBuffer());
  await writeFile(tempMp3, audioBytes);

  // macOS afconvert yordamida m4a ga o'tkazish
  try {
    await run("/usr/bin/afconvert", ["-f", "m4af", "-d", "aac", "-b", "64000", tempMp3, outM4a]);
  } finally {
    if (existsSync(tempMp3)) await rm(tempMp3);
  }

  manifest[id] = { hash, voice: line.voice, provider: "elevenlabs", voiceId };
  done++;
  return "ok";
}

// Sekin-asta navbat bilan (quota va rate limitdan qochish uchun)
for (let i = 0; i < entries.length; i++) {
  const [id, line] = entries[i];
  let success = false;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await synth(id, line);
      if (res === "skip") {
        console.log(`[${i + 1}/${entries.length}] · ${id} (mavjud)`);
      } else {
        console.log(`[${i + 1}/${entries.length}] ✓ ${id} (${line.voice}) muvaffaqiyatli sintez qilindi`);
      }
      success = true;
      break;
    } catch (err) {
      console.warn(`[${i + 1}/${entries.length}] ! ${id} urinish ${attempt}/3 xatolik: ${err.message}`);
      if (attempt < 3) {
        await new Promise(r => setTimeout(r, 2000 * attempt));
      } else {
        failed++;
      }
    }
  }
  // API orasida ozgina nafas olish
  await new Promise(r => setTimeout(r, 300));
}

await writeFile(manifestPath, JSON.stringify(manifest, null, 2));
console.log(`\nNatija: ${done} yangi yaratildi, ${skipped} mavjud edi, ${failed} xato.`);
