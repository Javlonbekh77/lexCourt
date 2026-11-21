#!/usr/bin/env python3
"""
Sudyaning sud jarayonidagi (boshidagi VoiceLab gaplaridan keyingi) 15 ta replikasini
sof o'zbekcha chuqur bariton (uz-UZ-SardorNeural) bilan qayta generatsiya qilish.
Gemini raw va ElevenLabs aktsentli audiolarni to'liq almashtiradi.
"""

import asyncio
import json
import os
import subprocess
import edge_tts

JUDGE_TRIAL_LINES = [
    "oath_manuel",
    "oath_malika",
    "judge_cross_d",
    "judge_dismiss",
    "judge_def_witness",
    "judge_cross_p",
    "judge_debate_p",
    "judge_debate_d",
    "judge_closing_p",
    "judge_closing_d",
    "judge_timeup",
    "judge_retire",
    "verdict_p",
    "verdict_d",
    "judge_close",
]

VOICE_CONFIG = {
    "voice": "uz-UZ-SardorNeural",
    "rate": "-6%",
    "pitch": "-10Hz",
    "volume": "+10%",
}

async def main():
    script_path = "src/simulator/data/scripts/telefon.json"
    with open(script_path, "r", encoding="utf-8") as f:
        script = json.load(f)

    out_dir = "public/audio/telefon"
    os.makedirs(out_dir, exist_ok=True)

    manifest_path = os.path.join(out_dir, "manifest.json")
    if os.path.exists(manifest_path):
        with open(manifest_path, "r", encoding="utf-8") as f:
            manifest = json.load(f)
    else:
        manifest = {}

    print(f"Sintez qilinadigan sudya replikalari: {len(JUDGE_TRIAL_LINES)}")

    for i, line_id in enumerate(JUDGE_TRIAL_LINES, 1):
        line_data = script["lines"].get(line_id)
        if not line_data:
            print(f"Xato: {line_id} topilmadi!")
            continue

        text = line_data["text"]
        print(f"[{i}/{len(JUDGE_TRIAL_LINES)}] {line_id} -> {text[:50]}...")

        temp_mp3 = f"{out_dir}/{line_id}_temp.mp3"
        out_m4a = f"{out_dir}/{line_id}.m4a"

        communicate = edge_tts.Communicate(
            text=text,
            voice=VOICE_CONFIG["voice"],
            rate=VOICE_CONFIG["rate"],
            pitch=VOICE_CONFIG["pitch"],
            volume=VOICE_CONFIG["volume"],
        )
        await communicate.save(temp_mp3)

        subprocess.run(
            ["/usr/bin/afconvert", "-f", "m4af", "-d", "aac", "-b", "64000", temp_mp3, out_m4a],
            check=True,
        )
        if os.path.exists(temp_mp3):
            os.remove(temp_mp3)

        manifest[line_id] = {
            "voice": "judge",
            "provider": "edge-tts",
            "model": VOICE_CONFIG["voice"],
            "settings": VOICE_CONFIG,
        }

    with open(manifest_path, "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2, ensure_ascii=False)

    print("\n✓ Sudyaning barcha jarayon gaplari sof o'zbekcha bariton ovozda tayyor!")

if __name__ == "__main__":
    asyncio.run(main())
