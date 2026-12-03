#!/usr/bin/env bash
# Prepare media for the site. Needs ffmpeg (brew install ffmpeg / ffmpeg.org).
#
#   tools/make-media.sh reel  masters/reel.mov          -> assets/reel-1280|1920|2560.mp4 + reel-poster.webp
#   tools/make-media.sh video masters/flower.mov flower  -> assets/flower.mp4 (6 s loop, no sound) + flower.webp poster
#   tools/make-media.sh image masters/still.png still01  -> assets/still01.webp + -960.webp + -480.webp
#
# Keep every file under ~20 MB (GitHub limit is 100 MB per file, but visitors pay for every megabyte).
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p assets
kind="$1"; src="$2"; name="${3:-}"

webp() { ffmpeg -loglevel error -y -i "$1" -frames:v 1 -vf "scale='min($2,iw)':-2" -c:v libwebp -quality "${4:-80}" "$3"; }

case "$kind" in
  reel)
    for w in 1280 1920 2560; do
      crf=$([ "$w" = 1280 ] && echo 23 || echo 21)
      ffmpeg -loglevel error -y -i "$src" -vf "scale=$w:-2" -c:v libx264 -preset slow -crf "$crf" \
        -profile:v high -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart "assets/reel-$w.mp4"
    done
    ffmpeg -loglevel error -y -ss 1 -i "$src" -frames:v 1 -vf "scale=1920:-2" -c:v libwebp -quality 80 assets/reel-poster.webp
    ;;
  video)
    [ -n "$name" ] || { echo "name?"; exit 1; }
    ffmpeg -loglevel error -y -i "$src" -t "${SECONDS_MAX:-6}" -vf "scale='min(1600,iw)':-2" -an -c:v libx264 -preset slow -crf 24 \
      -profile:v high -pix_fmt yuv420p -movflags +faststart "assets/$name.mp4"
    ffmpeg -loglevel error -y -ss 0.5 -i "$src" -frames:v 1 -vf "scale='min(1600,iw)':-2" -c:v libwebp -quality 78 "assets/$name.webp"
    ;;
  image)
    [ -n "$name" ] || { echo "name?"; exit 1; }
    webp "$src" 1920 "assets/$name.webp"
    webp "$src" 960  "assets/$name-960.webp"
    webp "$src" 480  "assets/$name-480.webp" 75
    ;;
  *) echo "usage: make-media.sh reel|video|image <master> [name]"; exit 1;;
esac
ls -lh assets | tail -n +2
