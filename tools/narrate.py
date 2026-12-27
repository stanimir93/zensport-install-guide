"""Speaks tools/narration.json with Supertonic 3 (runs locally) into .build/audio.

    pip install supertonic
    python tools/narrate.py ios-en android-en ios-ro android-ro
"""
import json, sys
from pathlib import Path
import numpy as np
from supertonic import TTS

VOICE = "F2"
root = Path(__file__).resolve().parent.parent
lines = json.loads((root / "tools/narration.json").read_text())
tts = TTS(intra_op_num_threads=2)
style = tts.get_voice_style(voice_name=VOICE)
for key in sys.argv[1:] or lines:
    out = root / ".build/audio" / key
    out.mkdir(parents=True, exist_ok=True)
    for i, text in enumerate(lines[key]):
        wav, _ = tts.synthesize(text, voice_style=style, lang=key[-2:], total_steps=12, speed=1.0)
        wav = np.asarray(wav).reshape(-1)
        loud = np.flatnonzero(np.abs(wav) > 0.01)  # cut the silence at both ends
        pad = int(tts.sample_rate * 0.06)
        wav = wav[max(0, loud[0] - pad): loud[-1] + pad]
        tts.save_audio(wav.reshape(1, -1), str(out / f"{i}.wav"))
