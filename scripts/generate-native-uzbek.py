#!/usr/bin/env python3
"""
Native Uzbek Neural TTS (uz-UZ-MadinaNeural & uz-UZ-SardorNeural)
Haqiqiy o'zbek tili modellari orqali sud zalidagi barcha ishtirokchilar ovozini yaratish.
Har bir qahramon uchun maxsus pitch va rate sozlamalari orqali xarakter yaratilgan:
- lawyer (Advokat Gulnoza): Madina (+6% tezlik, +2Hz pitch - qat'iy va ishonchli advokat)
- malika (Menejer Malika): Madina (-3% tezlik, -4Hz pitch - vazmin, muloyim ayol)
- clerk (Sud kotibi): Sardor (+4% tezlik, +4Hz pitch, +20% volume - jarangdor sud kotibi)
- bobur (Muhandis Bobur): Sardor (-4% tezlik, -8Hz pitch - chuqur va vazmin muhandis)
- manuel (Manuel do'st): Sardor (+5% tezlik, +0Hz pitch - yosh, tabiiy yigit)
"""

import asyncio
import json
import os
import subprocess
import edge_tts

VOICE_CONFIG = {
    "lawyer": {
        "voice": "uz-UZ-MadinaNeural",
        "rate": "+6%",
        "pitch": "+2Hz",
        "volume": "+0%"
    },
    "malika": {
        "voice": "uz-UZ-MadinaNeural",
        "rate": "-3%",
        "pitch": "-4Hz",
        "volume": "+0%"
    },
    "clerk": {
        "voice": "uz-UZ-SardorNeural",
        "rate": "+4%",
        "pitch": "+4Hz",
        "volume": "+20%"
    },
    "bobur": {
        "voice": "uz-UZ-SardorNeural",
        "rate": "-4%",
        "pitch": "-8Hz",
        "volume": "+0%"
    },
    "manuel": {
        "voice": "uz-UZ-SardorNeural",
        "rate": "+5%",
        "pitch": "+0Hz",
        "volume": "+0%"
    }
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

    entries = [
        (k, v) for k, v in script["lines"].items()
        if not k.startswith("test_") and not k.startswith("nar_") and v["voice"] != "judge" and v["voice"] in VOICE_CONFIG
    ]

    print(f"Sintez qilinadigan sof o'zbekcha gaplar: {len(entries)}")

    for i, (line_id, line_data) in enumerate(entries, 1):
        voice_role = line_data["voice"]
        cfg = VOICE_CONFIG[voice_role]
        text = line_data["text"]

        print(f"[{i}/{len(entries)}] {line_id} ({voice_role}) -> {cfg['voice']} ({text[:40]}...)")

        temp_mp3 = f"{out_dir}/{line_id}_temp.mp3"
        out_m4a = f"{out_dir}/{line_id}.m4a"

        communicate = edge_tts.Communicate(
            text=text,
            voice=cfg["voice"],
            rate=cfg["rate"],
            pitch=cfg["pitch"],
            volume=cfg["volume"]
        )
        await communicate.save(temp_mp3)

        # AAC m4a ga o'tkazish
        subprocess.run(
            ["/usr/bin/afconvert", "-f", "m4af", "-d", "aac", "-b", "64000", temp_mp3, out_m4a],
            check=True
        )
        if os.path.exists(temp_mp3):
            os.remove(temp_mp3)

        manifest[line_id] = {
            "voice": voice_role,
            "provider": "edge-tts",
            "model": cfg["voice"],
            "settings": cfg
        }

    with open(manifest_path, "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2, ensure_ascii=False)

    print("\n✓ Barcha 22 ta replika sof o'zbekcha modelda tayyor bo'ldi!")

if __name__ == "__main__":
    asyncio.run(main())
