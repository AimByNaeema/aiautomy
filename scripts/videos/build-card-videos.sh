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
  "home-digitalstudio  52235  1   a-middle-age-mother-helps-her-little-daughter-with-paper-52235"
  "projects-digitalstudio 51381 0 a-hand-adds-eyes-to-a-santa-claus-illustration-on-51381"
  "home-relay          4908   1   person-working-while-scrolling-on-social-networks-4908"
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

# Wide (16:7) banner loops shown under each inner page's header. One clip per
# page; none of them is used anywhere else on the site.
# Columns: name, mixkit id, start(s), vertical crop position (0-1), filter.
PAGE_CLIPS=(
  "page-about               49927 1  0.40 null"
  "page-blog                49912 1  0.40 eq=gamma=1.2:brightness=0.03"
  "page-services            33407 2  0.45 null"
  "page-web-3d-development  799   1  0.45 eq=contrast=1.12:gamma=0.88:saturation=1.1"
  "page-ai-agents           8811  1  0.30 null"
  "page-business-automation 47266 2  0.50 eq=gamma=1.25:brightness=0.03"
  "page-ai-marketing        48713 1  0.45 eq=gamma=1.1"
  "page-ai-video            5870  1  0.50 null"
  "page-ai-seo              4713  2  0.50 eq=gamma=1.1"
  "page-lead-generation     15773 2  0.50 null"
  "page-ecommerce-ai        4705  2  0.40 eq=gamma=1.25:brightness=0.03"
  "page-data-intelligence   38490 3  0.50 null"
  "page-custom-engineering  42620 1  0.45 eq=gamma=1.1"
  "page-industries          4648  2  0.40 null"
  "page-projects            42617 2  0.45 eq=gamma=1.1"
  "page-how-it-works        48715 1  0.45 eq=gamma=1.15"
  "page-pricing             47416 0  0.55 null"
  "page-contact             49287 2  0.35 null"
  "page-faq                 42652 1  0.50 null"
  "page-solutions           48714 2  0.35 null"
  "page-platform            23375 4  0.40 null"
  "page-features            41201 2  0.50 eq=gamma=1.1"
  "page-resources           21595 2  0.50 null"
  "page-get-started         32833 2  0.40 null"
  "page-uk                  33823 2  0.40 null"
  "page-us                  4442  1  0.40 null"
  "page-pk                  9776  2  0.50 null"
  "showcase-web-3d-development  13231 2  0.40 eq=gamma=1.3:brightness=0.03"
  "showcase-ai-agents           8797  2  0.45 null"
  "showcase-business-automation 45848 2  0.40 eq=gamma=1.25:brightness=0.03"
  "showcase-ai-marketing        4916  2  0.45 eq=gamma=1.25:brightness=0.03"
  "showcase-ai-video            50610 0  0.50 eq=gamma=1.3:brightness=0.03"
  "showcase-ai-seo              41204 2  0.50 null"
  "showcase-lead-generation     4802  2  0.50 null"
  "showcase-ecommerce-ai        8773  2  0.45 null"
  "showcase-data-intelligence   4835  2  0.50 null"
  "showcase-custom-engineering  23158 2  0.40 eq=gamma=1.1"
  "industry-ecommerce-retail        49381 2  0.40 null"
  "industry-real-estate             36087 3  0.45 eq=gamma=1.25:brightness=0.03"
  "industry-restaurants-hospitality 3574  1  0.45 null"
  "industry-healthcare-admin        48385 2  0.50 null"
  "industry-professional-services   4813  2  0.40 null"
  "industry-marketing-advertising   50641 2  0.45 eq=gamma=1.4:brightness=0.04"
  "industry-education               50114 0  0.50 null"
  "industry-saas-technology         4919  2  0.50 null"
  "industry-finance-operations      47007 1  0.50 null"
  "industry-startups                21247 0  0.40 eq=gamma=1.25:brightness=0.03"
  "industry-local-businesses        35386 2  0.45 null"
)
for row in "${PAGE_CLIPS[@]}"; do
  read -r name id start yc extra <<<"$row"
  raw="$SRC/$id-720.mp4"
  [ -s "$raw" ] || curl -fsSL -o "$raw" "https://assets.mixkit.co/videos/$id/$id-720.mp4"
  len=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$raw")
  d=$(awk -v l="$len" -v s="$start" -v d="$DUR" 'BEGIN{x=l-s-0.2; print (x<d)?x:d}')
  fo=$(awk -v d="$d" 'BEGIN{print d-0.45}')
  crop="$extra,scale=1280:560:force_original_aspect_ratio=increase:flags=lanczos,crop=1280:560:(iw-1280)/2:(ih-560)*$yc,setsar=1"
  ffmpeg -y -loglevel error -ss "$start" -t "$d" -i "$raw" -vf "$crop,fps=30,fade=t=in:st=0:d=0.45,fade=t=out:st=$fo:d=0.45" \
    -c:v libx264 -preset slow -crf 31 -pix_fmt yuv420p -movflags +faststart -an "$OUT/$name.mp4"
  ffmpeg -y -loglevel error -ss "$(awk -v s="$start" 'BEGIN{print s+1}')" -i "$raw" -frames:v 1 -vf "$crop" -quality 75 "$OUT/$name.webp"
  for q in 34 36 38; do  # keep each banner under ~750 KB
    [ "$(stat -c %s "$OUT/$name.mp4")" -le 760000 ] && break
    ffmpeg -y -loglevel error -i "$OUT/$name.mp4" -c:v libx264 -preset slow -crf $q -pix_fmt yuv420p -movflags +faststart -an "/tmp/$name.mp4" && mv "/tmp/$name.mp4" "$OUT/$name.mp4"
  done
  printf '%-26s %5s KB  (%ss)\n' "$name" "$(( $(stat -c %s "$OUT/$name.mp4") / 1024 ))" "$d"
done
