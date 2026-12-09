#!/usr/bin/env bash
# Lay Mirelo's audio under the rendered film (out/film.mp4) -> out/film-mirelo.mp4
#
# All sounds are Mirelo generations (see sound/mirelo/README.md for prompts and seeds):
#   music.mp3            generate_music scored to the picture
#   glass-2.wav          text_to_sfx glass break, crash at 0.27 s -> lands 3.65 s
#   sting-2.wav          text_to_sfx tense string sting, 6.55 s to 8.60 s
#   ui/whoosh-1.wav      opening breath, 0.00 s
#   ui/pop-1.wav         client chips pop, 0.483 s
#   ui/card-2.wav        result card lands (tap at 0.58 s in file), 3.383 / 6.283 / 9.183 / 12.083 s
#   ui/blip-1.wav        stems appear 9.45 / 9.75 s, Spanish waveform 12.35 s
#   ui/click-2.wav       button press 15.583 s (file trimmed to the first click)
#   ui/chime-1.wav       logo bar arrives, 16.80 s
#
# Music sits about 16 dB under the effects and ducks further under glass and sting.
# A fixed gain brings the mix to about -14 LUFS, a limiter holds peaks at -1 dBFS.
# Run from the repo root.
set -euo pipefail
S=mirelo-film/sound/mirelo
U=$S/ui
TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT

# mono -> stereo, gain, delay (ms)
place(){ echo "aresample=48000,pan=stereo|c0=c0|c1=c0,volume=$1dB,adelay=$2|$2"; }

ffmpeg -v error -y \
 -i "$S/music.mp3" -i "$S/glass-2.wav" -i "$S/sting-2.wav" \
 -i "$U/whoosh-1.wav" -i "$U/pop-1.wav" -i "$U/card-2.wav" -i "$U/blip-1.wav" \
 -i "$U/click-2.wav" -i "$U/chime-1.wav" -filter_complex "
 [1:a]$(place 3 3380)[glass];
 [2:a]afade=t=out:st=1.65:d=0.4,$(place -6 6550)[sting];
 [glass][sting]amix=inputs=2:normalize=0:duration=longest,apad=whole_dur=20[hero];
 [hero]asplit[hero1][key];
 [0:a]aresample=48000,volume=-16dB,afade=t=in:d=0.3,afade=t=out:st=19.2:d=0.8[m0];
 [m0][key]sidechaincompress=threshold=0.02:ratio=6:attack=10:release=400[music];

 [3:a]$(place -6 0)[whoosh];
 [4:a]$(place -2 483)[pop];
 [5:a]atrim=start=0.56,asetpts=PTS-STARTPTS,asplit=4[c1][c2][c3][c4];
 [c1]$(place 2 3363)[card1]; [c2]$(place 2 6263)[card2];
 [c3]$(place 2 9163)[card3]; [c4]$(place 2 12063)[card4];
 [6:a]asplit=3[b1][b2][b3];
 [b1]$(place -3 9450)[blip1]; [b2]$(place -3 9750)[blip2]; [b3]$(place -3 12350)[blip3];
 [7:a]atrim=end=0.25,afade=t=out:st=0.18:d=0.07,$(place 0 15569)[click];
 [8:a]$(place -4 16781)[chime];

 [music][hero1][whoosh][pop][card1][card2][card3][card4][blip1][blip2][blip3][click][chime]
   amix=inputs=13:normalize=0:duration=first,atrim=end=20[a]" \
 -map "[a]" -c:a pcm_f32le "$TMP/pre.wav"

I=$(ffmpeg -hide_banner -i "$TMP/pre.wav" -af ebur128=framelog=quiet -f null - 2>&1 | awk '/^ +I:/{print $2}')
G=$(python3 -c "print(round(-14 - ($I), 2))")
echo "pre-mix ${I} LUFS, applying ${G} dB"

ffmpeg -v error -y -i out/film.mp4 -i "$TMP/pre.wav" \
 -filter_complex "[1:a]volume=${G}dB,alimiter=limit=0.78:attack=1:release=50:level=false[a]" \
 -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 256k -t 20 -movflags +faststart out/film-mirelo.mp4
