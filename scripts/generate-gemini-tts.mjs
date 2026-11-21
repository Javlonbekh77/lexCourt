#!/usr/bin/env node
/**
 * ElevenLabs kvotasi yetmagan oxirgi gaplarni Gemini TTS orqali to'ldiradi.
 * Gemini Free tier 3 RPM bo'lgani uchun so'rovlar orasida 15-20s kutadi.
 */
import { execFile } from "node:child_process";
import { existsSync } from "node:fs";
import { readFile, rm, writeFile } from "node:fs/promises";
import { promisify } from "node:util";

const run = promisify(execFile);
const apiKey = process.env.VITE_GEMINI_API_KEY;
if (!apiKey) {
  console.error("VITE_GEMINI_API_KEY topilmadi (.env)");
  process.exit(1);
}
const caseId = "telefon";
const outDir = `public/audio/${caseId}`;
const script = JSON.parse(await readFile(`src/simulator/data/scripts/${caseId}.json`, "utf8"));
const manifestPath = `${outDir}/manifest.json`;
const manifest = existsSync(manifestPath) ? JSON.parse(await readFile(manifestPath, "utf8")) : {};

function createWavHeader(dataLength, sampleRate = 24000, numChannels = 1, bitsPerSample = 16) {
  const byteRate = sampleRate * numChannels * (bitsPerSample / 8);
  const blockAlign = numChannels * (bitsPerSample / 8);
  const buffer = Buffer.alloc(44);

  buffer.write("RIFF", 0);
  buffer.writeUInt32LE(36 + dataLength, 4);
  buffer.write("WAVE", 8);
  buffer.write("fmt ", 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20);
  buffer.writeUInt16LE(numChannels, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(byteRate, 28);
  buffer.writeUInt16LE(blockAlign, 32);
  buffer.writeUInt16LE(bitsPerSample, 34);
  buffer.write("data", 36);
  buffer.writeUInt32LE(dataLength, 40);

  return buffer;
}

const missingIds = Object.keys(script.lines).filter(id => !existsSync(`${outDir}/${id}.m4a`) && !id.startsWith("test_"));
console.log("Yetishmayotgan gaplar:", missingIds);

for (const id of missingIds) {
  const line = script.lines[id];
  console.log(`Sintez qilinmoqda: ${id} (${line.voice})...`);
  const voiceName = line.voice === "lawyer" || line.voice === "malika" ? "Aoede" : "Puck";

  let success = false;
  while (!success) {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${apiKey}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: line.text }] }],
        generationConfig: {
          responseModalities: ["AUDIO"],
          speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName } } }
        }
      })
    });

    if (res.status === 429) {
      console.log("Gemini 429 (rate limit). 15 soniya kutilmoqda...");
      await new Promise(r => setTimeout(r, 15000));
      continue;
    }

    if (!res.ok) {
      console.error(`Gemini xatolik ${res.status}:`, await res.text());
      break;
    }

    const data = await res.json();
    const b64 = data.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!b64) {
      console.error(`Audio data kelmadi: ${id}`);
      break;
    }

    const pcmBuf = Buffer.from(b64, "base64");
    const wavHeader = createWavHeader(pcmBuf.length, 24000, 1, 16);
    const tempWav = `${outDir}/${id}_temp.wav`;
    const outM4a = `${outDir}/${id}.m4a`;

    await writeFile(tempWav, Buffer.concat([wavHeader, pcmBuf]));
    await run("/usr/bin/afconvert", ["-f", "m4af", "-d", "aac", "-b", "64000", tempWav, outM4a]);
    if (existsSync(tempWav)) await rm(tempWav);

    manifest[id] = { voice: line.voice, provider: "gemini", voiceName };
    console.log(`✓ ${id}.m4a muvaffaqiyatli yaratildi`);
    success = true;
    // Free tier RPM uchun ozgina kutish
    await new Promise(r => setTimeout(r, 10000));
  }
}

await writeFile(manifestPath, JSON.stringify(manifest, null, 2));
console.log("Barcha audio fayllar to'liq tayyor!");
