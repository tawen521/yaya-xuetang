#!/usr/bin/env python3
import asyncio
import json
import os
import subprocess
import sys
import tempfile
import wave
from pathlib import Path
import edge_tts

ROOT = Path(__file__).resolve().parent.parent
OUT_AUDIO = ROOT / "public" / "audio"
PUBLISH_AUDIO = ROOT / "public" / "__cursor" / "assets" / "audio"
OUT_MANIFEST = ROOT / "src" / "data" / "voiceManifest.ts"
ITEMS_JSON = Path("/tmp/yaya-voice-items.json")

ANNOUNCER_LINES = {
    "welcome": "欢迎来到芽芽峡谷！",
    "start": "全军出击！答题开始！",
    "first_blood": "第一滴血！漂亮开局！",
    "double_kill": "二连击破！势不可挡！",
    "triple_kill": "三连决胜！太厉害了！",
    "quadra_kill": "四连超凡！无人能挡！",
    "penta_kill": "五连绝世！天下无双！",
    "legendary": "超神啦！全场最强！",
    "good_1": "干得漂亮！",
    "good_2": "命中目标！",
    "good_3": "漂亮操作！",
    "encourage_1": "稳住，我们能赢！",
    "encourage_2": "别灰心，看讲解马上学会！",
    "encourage_3": "再来一题，逆风翻盘！",
    "victory": "胜利！恭喜你赢得本局！",
    "mvp": "胜利！你是本局 M V P！",
    "rank_up": "恭喜晋级！段位提升啦！",
    "finish_try": "闯关完成！再练一局拿三星！",
}

HERO_LINES = [
    ("yaya:select", "zh-CN-XiaoyiNeural", "+6%", "+4Hz", "芽芽小剑仙报到！生字古诗，一剑搞定！"),
    ("yaya:cheer", "zh-CN-XiaoyiNeural", "+6%", "+4Hz", "太厉害啦，继续往前冲呀！"),
    ("yaya:win", "zh-CN-XiaoyiNeural", "+6%", "+4Hz", "耶！我们是最强学习拍档！"),
    ("xingchen:select", "zh-CN-YunxiNeural", "+6%", "+2Hz", "星辰小法师就绪！口诀魔法，百算百中！"),
    ("xingchen:cheer", "zh-CN-YunxiNeural", "+6%", "+2Hz", "漂亮！算得又快又准！"),
    ("xingchen:win", "zh-CN-YunxiNeural", "+6%", "+2Hz", "胜利属于爱动脑筋的你！"),
    ("lingyi:select", "en-US-EmmaMultilingualNeural", "+4%", "+0Hz", "Ready! 灵翼小射手出击，单词百发百中！"),
    ("lingyi:cheer", "en-US-EmmaMultilingualNeural", "+4%", "+0Hz", "Awesome! 你答得太棒了！"),
    ("lingyi:win", "en-US-EmmaMultilingualNeural", "+4%", "+0Hz", "Victory! 你是英语小王者！"),
    ("linglu:select", "zh-CN-YunxiaNeural", "+4%", "+2Hz", "祥云小灵鹿来啦，我会一直守护你！"),
    ("linglu:cheer", "zh-CN-YunxiaNeural", "+4%", "+2Hz", "好样的，一题比一题更棒！"),
    ("linglu:win", "zh-CN-YunxiaNeural", "+4%", "+2Hz", "真开心，又拿到大星星啦！"),
]

SAMPLE_RATE = 24000
GAP_SECONDS = 0.14


async def synth_one(sem: asyncio.Semaphore, text: str, voice: str, rate: str, pitch: str, mp3_path: Path):
    async with sem:
        for attempt in range(4):
            try:
                comm = edge_tts.Communicate(text=text, voice=voice, rate=rate, pitch=pitch)
                await comm.save(str(mp3_path))
                if mp3_path.exists() and mp3_path.stat().st_size > 200:
                    return
            except Exception as exc:
                if attempt == 3:
                    raise RuntimeError(f"Failed TTS for {text!r}: {exc}") from exc
                await asyncio.sleep(0.6 * (attempt + 1))


def mp3_to_trimmed_wav(mp3_path: Path, wav_path: Path) -> float:
    # Convert to 24kHz mono PCM WAV and trim tiny leading/trailing dead silence
    cmd = [
        "ffmpeg", "-y", "-loglevel", "error",
        "-i", str(mp3_path),
        "-af", "silenceremove=start_periods=1:start_silence=0.02:start_threshold=-42dB,areverse,silenceremove=start_periods=1:start_silence=0.03:start_threshold=-42dB,areverse,volume=1.15",
        "-ar", str(SAMPLE_RATE), "-ac", "1", "-c:a", "pcm_s16le",
        str(wav_path),
    ]
    subprocess.run(cmd, check=True)
    with wave.open(str(wav_path), "rb") as w:
        frames = w.getnframes()
        dur = frames / float(w.getframerate())
    if dur < 0.08:
        # Fallback without silenceremove if clip was too short
        cmd2 = [
            "ffmpeg", "-y", "-loglevel", "error",
            "-i", str(mp3_path),
            "-ar", str(SAMPLE_RATE), "-ac", "1", "-c:a", "pcm_s16le",
            str(wav_path),
        ]
        subprocess.run(cmd2, check=True)
        with wave.open(str(wav_path), "rb") as w:
            dur = w.getnframes() / float(w.getframerate())
    return dur


async def build_sprite(name: str, entries: list[tuple[str, str, str, str, str]], bitrate: str = "48k") -> dict[str, list[float]]:
    print(f"Building sprite '{name}' ({len(entries)} clips)...", flush=True)
    sem = asyncio.Semaphore(12)
    with tempfile.TemporaryDirectory(prefix=f"yaya-{name}-") as tmpdir:
        tmp = Path(tmpdir)
        tasks = []
        mp3_files = []
        for idx, (key, voice, rate, pitch, text) in enumerate(entries):
            mp3_path = tmp / f"{idx:04d}.mp3"
            mp3_files.append((idx, key, mp3_path))
            tasks.append(synth_one(sem, text, voice, rate, pitch, mp3_path))
        await asyncio.gather(*tasks)

        combined_wav = tmp / f"{name}.wav"
        gap_frames = int(SAMPLE_RATE * GAP_SECONDS)
        silence_bytes = b"\x00\x00" * gap_frames

        offsets: dict[str, list[float]] = {}
        cursor_frames = int(SAMPLE_RATE * 0.04)  # small leading pad

        with wave.open(str(combined_wav), "wb") as out_w:
            out_w.setnchannels(1)
            out_w.setsampwidth(2)
            out_w.setframerate(SAMPLE_RATE)
            out_w.writeframes(b"\x00\x00" * cursor_frames)

            for idx, key, mp3_path in mp3_files:
                wav_path = tmp / f"{idx:04d}.wav"
                mp3_to_trimmed_wav(mp3_path, wav_path)
                with wave.open(str(wav_path), "rb") as in_w:
                    nframes = in_w.getnframes()
                    pcm = in_w.readframes(nframes)
                start_sec = round(cursor_frames / float(SAMPLE_RATE), 3)
                dur_sec = round(nframes / float(SAMPLE_RATE), 3)
                offsets[key] = [start_sec, dur_sec]
                out_w.writeframes(pcm)
                out_w.writeframes(silence_bytes)
                cursor_frames += nframes + gap_frames

        out_mp3 = OUT_AUDIO / f"{name}.mp3"
        subprocess.run([
            "ffmpeg", "-y", "-loglevel", "error",
            "-i", str(combined_wav),
            "-ar", str(SAMPLE_RATE), "-ac", "1", "-b:a", bitrate,
            str(out_mp3),
        ], check=True)
        size_kb = out_mp3.stat().st_size / 1024
        print(f"  -> {out_mp3.name}: {size_kb:.1f} KB ({len(offsets)} clips)", flush=True)
        return offsets


def load_existing_manifest() -> dict[str, dict[str, list[float]]]:
    text = OUT_MANIFEST.read_text(encoding="utf-8")
    start = text.index("{")
    return json.loads(text[start:])


async def main():
    OUT_AUDIO.mkdir(parents=True, exist_ok=True)
    PUBLISH_AUDIO.mkdir(parents=True, exist_ok=True)
    items = json.loads(ITEMS_JSON.read_text(encoding="utf-8"))
    content_only = "--content-only" in sys.argv or "--chars-only" in sys.argv
    chars_only = "--chars-only" in sys.argv

    manifest: dict[str, dict[str, list[float]]] = {}
    if content_only and OUT_MANIFEST.exists():
        existing = load_existing_manifest()
        for key in ("announcer-classic", "announcer-hype", "heroes"):
            manifest[key] = existing[key]
    else:
        manifest["announcer-classic"] = await build_sprite(
            "announcer-classic",
            [(k, "zh-CN-XiaoxiaoNeural", "+10%", "+2Hz", v) for k, v in ANNOUNCER_LINES.items()],
            bitrate="56k",
        )

        manifest["announcer-hype"] = await build_sprite(
            "announcer-hype",
            [(k, "zh-CN-YunjianNeural", "+12%", "+2Hz", v) for k, v in ANNOUNCER_LINES.items()],
            bitrate="56k",
        )

        manifest["heroes"] = await build_sprite(
            "heroes",
            HERO_LINES,
            bitrate="56k",
        )

    if chars_only and OUT_MANIFEST.exists():
        existing = load_existing_manifest()
        for key in ("english-words", "english-sentences", "chinese-poems"):
            manifest[key] = existing[key]
    else:
        manifest["english-words"] = await build_sprite(
            "english-words",
            [(w, "en-US-JennyNeural", "-4%", "+0Hz", w) for w in items["enWords"]],
            bitrate="48k",
        )

        manifest["english-sentences"] = await build_sprite(
            "english-sentences",
            [(s, "en-US-JennyNeural", "-4%", "+0Hz", s) for s in items["enSentences"]],
            bitrate="48k",
        )

        manifest["chinese-poems"] = await build_sprite(
            "chinese-poems",
            [(line, "zh-CN-XiaoxiaoNeural", "-4%", "+0Hz", line) for line in items["poemLines"]],
            bitrate="48k",
        )

    manifest["chinese-chars"] = await build_sprite(
        "chinese-chars",
        [(ch, "zh-CN-XiaoxiaoNeural", "-4%", "+0Hz", ch) for ch in items["zhChars"]],
        bitrate="40k",
    )

    ts = (
        "// Auto-generated by scripts/generate_voices.py\n"
        "export type SpriteName =\n"
        "  | 'announcer-classic'\n"
        "  | 'announcer-hype'\n"
        "  | 'heroes'\n"
        "  | 'english-words'\n"
        "  | 'english-sentences'\n"
        "  | 'chinese-poems'\n"
        "  | 'chinese-chars'\n\n"
        "export type SpriteSlice = readonly [start: number, duration: number]\n\n"
        f"export const VOICE_MANIFEST: Record<SpriteName, Record<string, SpriteSlice>> = {json.dumps(manifest, ensure_ascii=False, indent=2)}\n"
    )
    OUT_MANIFEST.write_text(ts, encoding="utf-8")
    for mp3_path in OUT_AUDIO.glob("*.mp3"):
        target = PUBLISH_AUDIO / mp3_path.name
        target.write_bytes(mp3_path.read_bytes())
    total_kb = sum(p.stat().st_size for p in OUT_AUDIO.glob("*.mp3")) / 1024
    print(f"All sprites generated! Total audio size: {total_kb:.1f} KB ({total_kb/1024:.2f} MB)")


if __name__ == "__main__":
    asyncio.run(main())
