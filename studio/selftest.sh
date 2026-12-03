#!/usr/bin/env bash
# Proves each tool works with a small real job. Outputs go to studio/out/.
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"; source "$HERE/env.sh"
OUT="$HERE/out"; mkdir -p "$OUT"; cd "$HERE"
pass=(); fail=()
ok(){ pass+=("$1"); echo "PASS $1"; }; ko(){ fail+=("$1"); echo "FAIL $1"; }

echo "== Remotion: 5s Arabic reel (1080x1920)"
npx remotion render remotion/index.ts Reel "$OUT/remotion-reel.mp4" $REMOTION_BROWSER_FLAG --log=error \
  && ffprobe -v error "$OUT/remotion-reel.mp4" && ok remotion || ko remotion

echo "== HyperFrames: 8s Arabic reel"
( cd hyperframes-reel && npx hyperframes render --quiet -o "$OUT/hyperframes-reel.mp4" ) \
  && ffprobe -v error "$OUT/hyperframes-reel.mp4" && ok hyperframes || ko hyperframes

echo "== Original music (pretty_midi + FluidSynth) + ffmpeg mux/transcode"
python3 "$HERE/../tools/design/music.py" warm 8 "$OUT/music.wav" 3 \
  && ffmpeg -v error -y -i "$OUT/hyperframes-reel.mp4" -i "$OUT/music.wav" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest "$OUT/reel-with-music.mp4" \
  && ffmpeg -v error -y -i "$OUT/reel-with-music.mp4" -vf scale=720:-2 -c:v libx264 -crf 26 -c:a aac "$OUT/reel-720p.mp4" \
  && ok ffmpeg || ko ffmpeg

echo "== Whisper: Arabic speech -> text"
TEXT="مرحبا بكم في مدرسة الإخوة. التسجيلات مفتوحة الآن."
rm -f "$OUT"/speech.*
{ edge-tts --voice ar-SA-HamedNeural --text "$TEXT" --write-media "$OUT/speech.mp3" >/dev/null 2>&1 && [ -s "$OUT/speech.mp3" ]; } \
  || { rm -f "$OUT/speech.mp3"; espeak-ng -v ar -s 140 -w "$OUT/speech.wav" "$TEXT"; }
SPEECH=$(ls "$OUT"/speech.* | head -1)
whisper "$SPEECH" --model "${WHISPER_MODEL:-small}" --language ar --output_dir "$OUT" --output_format srt --fp16 False >/dev/null 2>&1 \
  && cat "$OUT"/speech.srt && [ -s "$OUT/speech.srt" ] && ok whisper || ko whisper

echo "== yt-dlp"
yt-dlp --version && if yt-dlp --skip-download --print "%(title)s" "https://www.youtube.com/watch?v=jNQXAC9IVRw" 2>/dev/null; then ok "yt-dlp(youtube)"
else echo "(YouTube unreachable here; trying a direct file)"; yt-dlp -q -o "$OUT/ytdlp.%(ext)s" "https://raw.githubusercontent.com/djaliljojo2023-ai/social-assets/main/marouchka/v2/v01-countdown-9.mp4" && ok "yt-dlp(direct)" || ko yt-dlp; fi

echo; echo "PASSED: ${pass[*]:-none}"; echo "FAILED: ${fail[*]:-none}"
[ ${#fail[@]} -eq 0 ]
