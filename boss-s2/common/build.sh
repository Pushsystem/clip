#!/bin/sh
# One command per episode of "บอสหมู ซีซั่น 2" (Paper Pop-up Book, vertical 1080x1920, 30 fps):  sh common/build.sh ep1
#   voice (if missing) + check, events, picture, mix, master (-14 LUFS), subtitles, readcheck, poster
#   VOICE=1 sh common/build.sh ep1    regenerate the Thai voice
LIB=${LIB:-/root/lemo-opuscar}
set -e
C=$(cd "$(dirname "$0")" && pwd); HERE=$(cd "$1" && pwd); NAME=boss-s2-$(basename "$HERE")
export LIB
[ -f "$LIB/core/render/video.mjs" ] || { echo "set LIB to the library folder"; exit 1; }
PY="$LIB/.venv/bin/python"; SZ=1080x1920; POSTER=${POSTER:-14}
CA=${SSL_CERT_FILE:-/root/.ccr/ca-bundle.crt}
mkdir -p "$HERE/out"
cd "$LIB"
if [ "${VOICE:-0}" = "1" ] || [ ! -f "$HERE/vo/v8.wav" ]; then
  SSL_CERT_FILE="$CA" "$PY" -I "$C/tools/tts_proxy.py" core/tts/tts_zh.py "$HERE/vo/lines.json" "$HERE/vo"
fi
"$PY" -I "$C/tools/asr_th.py" "$HERE/vo/lines.json" "$HERE/vo"
node core/render/events.mjs "$HERE" --out "$HERE/out/events.json"
node core/render/video.mjs "$HERE" --fps 30 --workers ${WORKERS:-3} --size $SZ --out "$HERE/out/video.mp4"
"$PY" "$C/mix.py" "$HERE"
cd "$HERE/out"
J=$(ffmpeg -hide_banner -i mix.wav -af loudnorm=I=-14:TP=-2.0:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
set -- $(echo "$J" | python3 -c "import json,sys;d=json.load(sys.stdin);print(d['input_i'],d['input_tp'],d['input_lra'],d['input_thresh'],d['target_offset'])")
ffmpeg -v error -y -i mix.wav -af "loudnorm=I=-14:TP=-2.0:LRA=11:measured_I=$1:measured_TP=$2:measured_LRA=$3:measured_thresh=$4:offset=$5:linear=true,alimiter=limit=0.84:level=false,aresample=48000" -ar 48000 master.wav
ffmpeg -v error -y -i video.mp4 -i master.wav -map 0:v -map 1:a -vf "noise=alls=3:allf=t" -c:v libx264 -preset slow -crf 19 -pix_fmt yuv420p \
  -c:a aac -b:a 192k -movflags +faststart -shortest "$HERE/$NAME.mp4"
ffmpeg -hide_banner -i "$HERE/$NAME.mp4" -af ebur128=peak=true -f null - 2>&1 | grep -A14 Summary | grep -E "I:|Peak:"
ffmpeg -v error -y -ss $POSTER -i "$HERE/$NAME.mp4" -frames:v 1 -q:v 3 "$HERE/poster.jpg"
cd "$LIB"
node "$C/tools/cues.mjs" "$HERE" > "$HERE/out/cues.json"
"$PY" core/render/srt.py "$HERE/out/cues.json" "$HERE/subtitles_th.srt"
node core/render/readcheck.mjs "$HERE" --size $SZ > "$HERE/out/readcheck.txt" || true
grep BAD "$HERE/out/readcheck.txt" || echo "readcheck: all OK"
echo "done: $HERE/$NAME.mp4"
