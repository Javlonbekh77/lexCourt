#!/usr/bin/env node
/**
 * ElevenLabs orqali faqat sud zalidagi ishtirokchilar (advokat, kotib, guvohlar) ovozini sintez qiladi.
 * Sudya ovozi va tashqi materiallar (narrator) o'zgarishsiz qoladi.
 */
import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { promisify } from "node:util";

const run = promisify(execFile);

// .env dan kalitni o'qish (agar process.env da bo'lmasa)
let apiKey = process.env.ELEVENLABS_API_KEY;
if (!apiKey && existsSync(".env")) {
  const envContent = await readFile(".env", "utf8");
  const match = envContent.match(/ELEVENLABS_API_KEY=(.+)/);
  if (match) apiKey = match[1].trim();
}

if (!apiKey) {
  console.error("ELEVENLABS_API_KEY topilmadi (.env)");
  process.exit(1);
}

// Bepul hisobda mavjud bo'lgan, jonli va professional ovozlar:
const VOICE_MAP = {
  lawyer: "EXAVITQu4vr4xnSDxMaL",  // Bella (Ayol - ravon, ishonchli advokat)
  clerk: "ErXwobaYiN019PkySvjV",   // Antoni (Erkak - rasmiy, aniq sud kotibi)
  bobur: "pNInz6obpgDQGcFmaJgB",   // Adam (Erkak - jiddiy, muhandis)
  manuel: "VR6AewLTigWG4xSOukaG",  // Arnold (Erkak - do'stona, tabiiy)
  malika: "FGY2WhTYpPnrIDTdsKH5",  // Laura (Ayol - muloyim, do'kon menejeri)
};

const caseId = "telefon";
const scriptPath = `src/simulator/data/scripts/${caseId}.json`;
const script = JSON.parse(await readFile(scriptPath, "utf8"));
const outDir = `public/audio/${caseId}`;
await mkdir(outDir, { recursive: true });

const manifestPath = `${outDir}/manifest.json`;
const manifest = existsSync(manifestPath) ? JSON.parse(await readFile(manifestPath, "utf8")) : {};

// Faqat sud zalidagi sudyadan boshqa rollar:
const entries = Object.entries(script.lines).filter(([id, line]) => {
  if (id.startsWith("test_") || id.startsWith("nar_")) return false;
  if (line.voice === "judge") return false; // Sudya ovoziga tegilmaydi
  return Boolean(VOICE_MAP[line.voice]);
});

console.log(`Sintez qilinadigan gaplar soni: ${entries.length}`);

let done = 0;
let failed = 0;

for (const [id, line] of entries) {
  const voiceId = VOICE_MAP[line.voice];
  const outM4a = `${outDir}/${id}.m4a`;
  const tempMp3 = `${outDir}/${id}_temp.mp3`;

  console.log(`[${done + 1}/${entries.length}] Sintez: ${id} (${line.voice}) -> ${line.text.slice(0, 45)}...`);

  try {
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
          stability: 0.35,
          similarity_boost: 0.85,
          style: 0.25,
          use_speaker_boost: true
        }
      })
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`ElevenLabs error (${res.status}): ${errText}`);
    }

    const audioBytes = Buffer.from(await res.arrayBuffer());
    await writeFile(tempMp3, audioBytes);

    // AAC m4a formatga o'tkazish
    await run("/usr/bin/afconvert", ["-f", "m4af", "-d", "aac", "-b", "64000", tempMp3, outM4a]);
    if (existsSync(tempMp3)) await rm(tempMp3);

    const hash = createHash("sha1").update(`${voiceId}|${line.text}`).digest("hex").slice(0, 12);
    manifest[id] = { hash, voice: line.voice, provider: "elevenlabs", voiceId };
    done++;
    console.log(`  ✓ Tayyor (${audioBytes.length} bayt)`);

    // API barqarorligi uchun ozgina pauza
    await new Promise((r) => setTimeout(r, 600));
  } catch (err) {
    console.error(`  ✗ Xatolik (${id}):`, err.message);
    if (existsSync(tempMp3)) await rm(tempMp3);
    failed++;
  }
}

await writeFile(manifestPath, JSON.stringify(manifest, null, 2));
console.log(`\nNatija: ${done} ta muvaffaqiyatli, ${failed} ta xato.`);
