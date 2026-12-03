# Studio (بيئة المونتاج)

Editing environment for Marouchka and Brothers School posts, stories and reels.

## Bring it up (fresh cloud container or any Ubuntu)
```bash
git clone --depth 1 https://github.com/djaliljojo2023-ai/social-assets && cd social-assets
bash studio/setup.sh          # ~3-5 min; installs everything, safe to re-run
source studio/env.sh
bash studio/selftest.sh       # renders test clips to studio/out/
```

| Tool | Use | Example |
|---|---|---|
| Remotion 4 (React) | animated reels/posts from code | `cd studio && npx remotion render remotion/index.ts Reel out/x.mp4 $REMOTION_BROWSER_FLAG --props='{"brand":"brothers","title":"..."}'` (compositions: `Reel` 1080x1920, `Post` 1080x1350) |
| HyperFrames (HeyGen) | HTML + GSAP to video | edit `studio/hyperframes-reel/index.html`, then `cd studio/hyperframes-reel && npx hyperframes render --quiet -o ../out/x.mp4` |
| ffmpeg | cut, mux music, transcode | see `selftest.sh` |
| Whisper | Arabic speech to subtitles | `whisper in.mp3 --model small --language ar --output_format srt --fp16 False` |
| yt-dlp | download reference media | `yt-dlp -o 'out/%(title)s.%(ext)s' URL` |
| Music | original background music | `python3 tools/design/music.py <warm|mystery|kids|bright|inspire> <seconds> out.wav <seed>` |
| Voice | Arabic voice-over | `edge-tts --voice ar-SA-HamedNeural --text "..." --write-media v.mp3` (needs internet to Microsoft; espeak-ng fallback) |

Fonts: Cairo (Arabic+Latin) in `studio/public/fonts` and `hyperframes-reel/fonts`. Logos: `logo-m.png`, `logo-bs.png`.

## Cloud container limits
The Claude cloud container blocks YouTube, OpenAI's model CDN, Microsoft TTS and Remotion's browser CDN.
- Remotion uses the local Playwright headless shell (`$REMOTION_BROWSER_FLAG`, set by setup.sh).
- Whisper models are mirrored to this repo's release `studio-models` (by `.github/workflows/studio.yml`); setup.sh downloads them from there.
- YouTube downloads and edge-tts: run in GitHub Actions (`studio.yml` runs the full self-test there).
