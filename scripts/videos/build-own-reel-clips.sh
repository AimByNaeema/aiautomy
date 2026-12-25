#!/usr/bin/env bash
# Builds card and banner clips from AIAUTOMY's own promo reels, replacing
# stock clips that showed teams or offices (AIAUTOMY is run by its founder).
#   REELS=/path/to/reels bash scripts/videos/build-own-reel-clips.sh
set -euo pipefail
cd "$(dirname "$0")/../.."
# REELS = folder holding the AIAUTOMY promo reels (kept outside the repo).
R=${REELS:?set REELS to the reels folder}; OUT=public/videos
cp public/videos/page-features.mp4 /tmp/page-features-src.mp4
FADE="fade=t=in:st=0:d=0.45,fade=t=out:st=7.55:d=0.45"
ENC="-c:v libx264 -preset slow -crf 28 -pix_fmt yuv420p -movflags +faststart -an"
poster(){ ffmpeg -y -loglevel error -ss 2.5 -i "$OUT/$1.mp4" -frames:v 1 -quality 78 "$OUT/$1.webp"; }
# 16:10 card: vertical reel centred on a blurred, darkened copy of itself.
pillar(){ # name reel start
  ffmpeg -y -loglevel error -ss "$3" -t 8 -i "$R/$2.mp4" -filter_complex \
  "[0:v]fps=30,split[a][b];[a]scale=960:600:force_original_aspect_ratio=increase,crop=960:600,boxblur=24:2,eq=brightness=-0.18:saturation=0.9[bg];[b]scale=-2:600:flags=lanczos[fg];[bg][fg]overlay=(W-w)/2:0,setsar=1,$FADE" \
  $ENC "$OUT/$1.mp4"; poster "$1"; }
# 4:5 portrait crop of a reel (keeps the middle of the frame).
portrait(){ # name reel start
  ffmpeg -y -loglevel error -ss "$3" -t 8 -i "$R/$2.mp4" -vf "fps=30,crop=1080:1350:0:285,scale=480:600:flags=lanczos,setsar=1,$FADE" $ENC "$OUT/$1.mp4"; poster "$1"; }
# 16:7 banner: three moments of one reel side by side on a blurred backdrop.
trip(){ # name reel s1 s2 s3
  ffmpeg -y -loglevel error -ss "$3" -t 8 -i "$R/$2.mp4" -ss "$4" -t 8 -i "$R/$2.mp4" -ss "$5" -t 8 -i "$R/$2.mp4" -filter_complex \
  "[1:v]fps=30,scale=1280:560:force_original_aspect_ratio=increase,crop=1280:560,boxblur=28:2,eq=brightness=-0.22[bg];[0:v]fps=30,scale=-2:520:flags=lanczos[p0];[1:v]fps=30,scale=-2:520:flags=lanczos[p1];[2:v]fps=30,scale=-2:520:flags=lanczos[p2];[bg][p0]overlay=(W/2-w/2)-w-28:20[t0];[t0][p1]overlay=(W-w)/2:20[t1];[t1][p2]overlay=(W/2+w/2)+28:20,setsar=1,$FADE" \
  $ENC "$OUT/$1.mp4"; poster "$1"; }
# Laptop from the Christmas reel, centred on its blurred backdrop. $2 = WxH.
laptop(){ # name WxH
  local W=${2%x*} H=${2#*x}
  ffmpeg -y -loglevel error -ss 3 -t 8 -i "$R/ai-automy-reel-christmas-laptop.mp4" -filter_complex \
  "[0:v]fps=30,split[a][b];[a]scale=$W:$H:force_original_aspect_ratio=increase,crop=$W:$H,boxblur=24:2,eq=brightness=-0.15[bg];[b]crop=1080:1060:0:560,scale=-2:$H:flags=lanczos[fg];[bg][fg]overlay=(W-w)/2:0,setsar=1,$FADE" \
  $ENC "$OUT/$1.mp4"; poster "$1"; }
# Tablet-and-charts clip (from the retired /features page) recut to 16:10.
tablet(){ # name src
  ffmpeg -y -loglevel error -i "$2" -t 8 -vf "fps=30,crop=896:560:192:0,scale=960:600:flags=lanczos,setsar=1,$FADE" $ENC "$OUT/$1.mp4"; poster "$1"; }

pillar service-marketing ai-automy-reel-sample-style2-magic 3
pillar service-leads     ai-automy-reel-real-estate-hd 7.5
tablet service-data      /tmp/page-features-src.mp4
pillar service-custom    ai-automy-reel-automation-agents 4
portrait planner-team    ai-automy-reel-cafe-orders-english-voice-hd 8
trip page-projects       ai-automy-reel-clinic-english-voice-hd 1 8 15.5
trip page-how-it-works   ai-automy-reel-final 0 6 11.8
laptop page-services     1280x560
trip page-ai-marketing   ai-automy-reel-sample-style2-magic 0.5 6.5 12.5
trip page-business-automation ai-automy-reel-cafe-orders-english-voice-hd 3 9.5 15.5
for f in "$OUT"/*.mp4; do printf '%-28s %5s KB\n' "$(basename "$f")" "$(( $(stat -c %s "$f") / 1024 ))"; done
