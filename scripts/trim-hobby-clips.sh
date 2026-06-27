#!/usr/bin/env bash
# Processes raw hobby media in Assets/ down to small, web-sized files in
# public/assets/hobbies/. The drone/bike originals (Drone.MOV ~494MB,
# bikeRide.MP4 ~158MB) are gitignored and never served directly — see .gitignore.
set -euo pipefail

cd "$(dirname "$0")/.."

FFMPEG="${FFMPEG:-ffmpeg}"

# Drone: 0-8s, smooth low beach flyover at sunset. Downscaled from 3840x2160.
"$FFMPEG" -y -ss 0 -t 8 -i "Assets/Drone.MOV" \
  -vf "scale=960:540" -an -c:v libx264 -crf 28 -preset medium -pix_fmt yuv420p -movflags +faststart \
  "public/assets/hobbies/drone.mp4"

# Bike: 2-10s, open road through greenery. Portrait source, downscaled width.
"$FFMPEG" -y -ss 2 -t 8 -i "Assets/bikeRide.MP4" \
  -vf "scale=480:-2" -an -c:v libx264 -crf 28 -preset medium -pix_fmt yuv420p -movflags +faststart \
  "public/assets/hobbies/bike-riding.mp4"

# Reading: source is a 4533x3400 ~3MB JPEG — downscale + recompress for a thumbnail card.
"$FFMPEG" -y -i "Assets/Reading_Book.jpg" -vf "scale=1200:-1" -q:v 4 \
  "public/assets/hobbies/reading.jpg"

echo "Done. public/assets/hobbies/{drone.mp4,bike-riding.mp4,reading.jpg} regenerated."
