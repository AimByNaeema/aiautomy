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
  "projects-pulse      4809   2   business-people-at-work-meeting-4809"
  "service-web         4938   0   hands-of-a-girl-working-on-a-computer-4938"
  "service-ai-agents   20961  0   robot-with-moving-eyes-20961"
  "service-automation  47257  2   robot-working-in-a-production-line-47257"
  "service-marketing   46680  1   brainstorming-over-the-meeting-table-46680"
  "service-video       34470  2   young-man-preparing-a-film-set-34470"
  "service-seo         42664  0   professional-woman-working-in-an-office-42664"
  "service-leads       4547   3   people-having-a-work-meeting-around-a-table-4547"
  "service-ecommerce   42121  1   couple-buying-online-42121"
  "service-data        46750  1   ceo-giving-feed-back-to-his-team-46750"
  "service-custom      918    1   busy-office-space-918"
)
DUR=8
# Extra lift for naturally dim footage, so every card reads bright.
declare -A LIFT=( [projects-cafe]="eq=gamma=1.45:brightness=0.03:saturation=1.08," [home-orbit]="eq=gamma=1.3:brightness=0.02," [service-web]="eq=gamma=1.08:brightness=0.02," [service-seo]="eq=gamma=1.1," )
for row in "${CLIPS[@]}"; do
  read -r name id start _page <<<"$row"
  raw="$SRC/$id-720.mp4"
  [ -s "$raw" ] || curl -fsSL -o "$raw" "https://assets.mixkit.co/videos/$id/$id-720.mp4"
  len=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$raw")
  d=$(awk -v l="$len" -v s="$start" -v d="$DUR" 'BEGIN{x=l-s-0.2; print (x<d)?x:d}')
  fo=$(awk -v d="$d" 'BEGIN{print d-0.45}')
  ffmpeg -y -loglevel error -ss "$start" -t "$d" -i "$raw" \
    -vf "${LIFT[$name]:-}scale=-2:600:flags=lanczos,crop=960:600,setsar=1,fps=30,fade=t=in:st=0:d=0.45,fade=t=out:st=$fo:d=0.45" \
    -c:v libx264 -preset slow -crf 28 -pix_fmt yuv420p -movflags +faststart -an "$OUT/$name.mp4"
  ffmpeg -y -loglevel error -ss "$(awk -v s="$start" 'BEGIN{print s+1}')" -i "$raw" -frames:v 1 \
    -vf "${LIFT[$name]:-}scale=-2:600:flags=lanczos,crop=960:600" -quality 78 "$OUT/$name.webp"
  printf '%-20s %5s KB  (%ss)\n' "$name" "$(( $(stat -c %s "$OUT/$name.mp4") / 1024 ))" "$d"
done

# Portrait (4:5) clips for the AI demo panels. Columns: name, id, start, x-centre (0-1).
DEMO_CLIPS=(
  "demo-support    21400  1  0.62"
  "demo-assistant  4872   1  0.50"
  "demo-ecommerce  42133  1  0.50"
  "demo-website    1730   1  0.45"
  "planner-team    21225  1  0.50"
)
for row in "${DEMO_CLIPS[@]}"; do
  read -r name id start xc <<<"$row"
  raw="$SRC/$id-720.mp4"
  [ -s "$raw" ] || curl -fsSL -o "$raw" "https://assets.mixkit.co/videos/$id/$id-720.mp4"
  len=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$raw")
  d=$(awk -v l="$len" -v s="$start" -v d="$DUR" 'BEGIN{x=l-s-0.2; print (x<d)?x:d}')
  fo=$(awk -v d="$d" 'BEGIN{print d-0.45}')
  lift=""; [ "$name" = demo-website ] && lift="eq=gamma=1.3:brightness=0.03,"
  vf="${lift}scale=480:600:force_original_aspect_ratio=increase:flags=lanczos,crop=480:600:(iw-480)*$xc:(ih-600)/2,setsar=1,fps=30,fade=t=in:st=0:d=0.45,fade=t=out:st=$fo:d=0.45"
  ffmpeg -y -loglevel error -ss "$start" -t "$d" -i "$raw" -vf "$vf" \
    -c:v libx264 -preset slow -crf 28 -pix_fmt yuv420p -movflags +faststart -an "$OUT/$name.mp4"
  ffmpeg -y -loglevel error -ss "$(awk -v s="$start" 'BEGIN{print s+1}')" -i "$raw" -frames:v 1 \
    -vf "${lift}scale=480:600:force_original_aspect_ratio=increase:flags=lanczos,crop=480:600:(iw-480)*$xc:(ih-600)/2" -quality 78 "$OUT/$name.webp"
  printf '%-20s %5s KB  (%ss)\n' "$name" "$(( $(stat -c %s "$OUT/$name.mp4") / 1024 ))" "$d"
done

# One montage for the services explorer: eight short cuts, none of which is
# used anywhere else on the home page. Columns: id, start(s), extra filter.
MONTAGE=(
  "914   2  eq=gamma=1.05"
  "22987 3  null"
  "46682 3  null"
  "34477 3  null"
  "42137 2  null"
  "29991 3  eq=gamma=1.3:brightness=0.03"
  "22961 8  eq=gamma=1.3:brightness=0.03"
  "46635 2  eq=gamma=1.25:brightness=0.02"
)
build_montage() { # name, then rows "id start filter"
  local name=$1; shift
  local SEG=2.4 XF=0.5 inputs=() filters="" i=0 prev off k id start extra raw
  for row in "$@"; do
    read -r id start extra <<<"$row"
    raw="$SRC/$id-720.mp4"
    [ -s "$raw" ] || curl -fsSL -o "$raw" "https://assets.mixkit.co/videos/$id/$id-720.mp4"
    inputs+=(-ss "$start" -t "$SEG" -i "$raw")
    filters+="[$i:v]$extra,scale=960:600:force_original_aspect_ratio=increase:flags=lanczos,crop=960:600,setsar=1,fps=30,format=yuv420p[v$i];"
    i=$((i+1))
  done
  prev="v0"; off=0
  for ((k=1; k<i; k++)); do
    off=$(awk -v o="$off" -v s="$SEG" -v x="$XF" 'BEGIN{print o+s-x}')
    filters+="[$prev][v$k]xfade=transition=fade:duration=$XF:offset=$off[x$k];"
    prev="x$k"
  done
  ffmpeg -y -loglevel error "${inputs[@]}" -filter_complex "${filters}[$prev]null[out]" -map "[out]" \
    -c:v libx264 -preset slow -crf 30 -pix_fmt yuv420p -movflags +faststart -an "$OUT/$name.mp4"
  ffmpeg -y -loglevel error -ss 0.8 -i "$OUT/$name.mp4" -frames:v 1 -quality 78 "$OUT/$name.webp"
  printf '%-20s %5s KB\n' "$name" "$(( $(stat -c %s "$OUT/$name.mp4") / 1024 ))"
}
build_montage explorer-montage "${MONTAGE[@]}"

# Industries section: one montage across sectors (none used elsewhere on home).
build_montage industries-montage \
  "15901 1 null" \
  "13126 3 null" \
  "4043  3 eq=gamma=1.3:brightness=0.03" \
  "17469 4 null" \
  "48166 2 null" \
  "5717  2 null" \
  "5903  2 null"
# (industries montage is re-encoded at CRF 32 after building to stay near 1 MB)
ffmpeg -y -loglevel error -i "$OUT/industries-montage.mp4" -c:v libx264 -preset slow -crf 32 -pix_fmt yuv420p -movflags +faststart -an /tmp/im.mp4 && mv /tmp/im.mp4 "$OUT/industries-montage.mp4"

# The two busiest scenes are re-encoded at CRF 31 to keep them under ~650 KB.
for n in service-automation service-custom; do
  ffmpeg -y -loglevel error -i "$OUT/$n.mp4" -c:v libx264 -preset slow -crf 31 -pix_fmt yuv420p -movflags +faststart -an "/tmp/$n.mp4" && mv "/tmp/$n.mp4" "$OUT/$n.mp4"
done
