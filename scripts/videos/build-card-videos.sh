#!/usr/bin/env bash
# Builds the short looping card clips in public/videos/ from Mixkit stock
# footage (Mixkit Stock Video Free License: commercial use, no attribution
# required — https://mixkit.co/license/#videoFree).
# Each clip: 8 s, 960x600 (16:10 centre crop), H.264, no audio, faded in/out
# so the loop restarts softly, plus a .webp poster frame.
#   bash scripts/videos/build-card-videos.sh
set -euo pipefail
cd "$(dirname "$0")/../.."
SRC=scripts/videos/src; OUT=public/videos
mkdir -p "$SRC" "$OUT"

# name            mixkit-id  start(s)  source page
CLIPS=(
  "home-ecommerce      42123  1   checking-an-item-on-a-sales-site-on-a-cell-42123"
  "home-cafe           41222  1   two-girls-chatting-at-the-counter-of-a-coffee-shop-41222"
  "projects-ecommerce  42130  0   delivering-a-package-to-a-woman-at-home-42130"
  "projects-cafe       41856  0   skilled-employee-working-in-a-coffee-shop-41856"
  "projects-social     34468  1   recording-a-blog-girl-walking-down-the-street-34468"
  "home-orbit          51134  0   woman-takes-her-headphones-to-listen-to-music-51134"
  "home-flowline       9159   0   woman-helping-customer-in-call-center-smiles-9159"
  "projects-orbit      4842   0   young-man-snaps-his-fingers-listening-to-music-4842"
  "projects-flowline   4603   0   a-pair-of-employees-working-in-a-call-center-4603"
  "projects-pulse      46746  0   engineers-working-with-multiple-computer-screens-46746"
  "service-web         41642  0   professional-programmer-working-on-a-big-computer-41642"
  "service-ai-agents   20961  0   robot-with-moving-eyes-20961"
)
DUR=8
for row in "${CLIPS[@]}"; do
  read -r name id start _page <<<"$row"
  raw="$SRC/$id-720.mp4"
  [ -s "$raw" ] || curl -fsSL -o "$raw" "https://assets.mixkit.co/videos/$id/$id-720.mp4"
  len=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$raw")
  d=$(awk -v l="$len" -v s="$start" -v d="$DUR" 'BEGIN{x=l-s-0.2; print (x<d)?x:d}')
  fo=$(awk -v d="$d" 'BEGIN{print d-0.45}')
  ffmpeg -y -loglevel error -ss "$start" -t "$d" -i "$raw" \
    -vf "scale=-2:600:flags=lanczos,crop=960:600,setsar=1,fps=30,fade=t=in:st=0:d=0.45,fade=t=out:st=$fo:d=0.45" \
    -c:v libx264 -preset slow -crf 28 -pix_fmt yuv420p -movflags +faststart -an "$OUT/$name.mp4"
  ffmpeg -y -loglevel error -ss "$(awk -v s="$start" 'BEGIN{print s+1}')" -i "$raw" -frames:v 1 \
    -vf "scale=-2:600:flags=lanczos,crop=960:600" -quality 78 "$OUT/$name.webp"
  printf '%-20s %5s KB  (%ss)\n' "$name" "$(( $(stat -c %s "$OUT/$name.mp4") / 1024 ))" "$d"
done
