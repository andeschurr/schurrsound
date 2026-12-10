#!/bin/sh
# The showreel stream in media/showreel/v1 (10 Dec 2026). Source: Wistia original asset of
# "Ande Schurr, Production Sound Mixer, Showreel 2026 (website cut)", 3840x2160 30 fps, 178.5 s,
# staged from ~/Downloads/Ande-Schurr-Showreel-2026-website-cut_4K_from-Wistia.mp4.
# Trim: frame 104 (3.4667 s) is the first frame of Jack at the pool; 0.5 s fade in from black.
# Chapter times in the trimmed file: 0, 9.8, 29.8, 44.8, 79.2, 93.4, 110.7, 134.3 (175 s in all).
# A new encode goes in a new folder (v2): the pieces are cached for a year.
# Usage: sh tools/showreel_encode.sh <source.mp4> <out-dir>
S="$1"; mkdir -p "$2" && cd "$2" || exit 1
ffmpeg -v error -stats -y -i "$S" -filter_complex "\
[0:v]trim=start_frame=104,setpts=PTS-STARTPTS,fade=t=in:st=0:d=0.5,split=3[a][b][c];\
[a]scale=1920:1080:flags=lanczos[v0];[b]scale=1280:720:flags=lanczos[v1];[c]scale=854:480:flags=lanczos[v2];\
[0:a]atrim=start=3.466667,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.4,asplit=3[a0][a1][a2]" \
 -map "[v0]" -map "[a0]" -map "[v1]" -map "[a1]" -map "[v2]" -map "[a2]" \
 -c:v libx264 -preset veryfast -tune film -pix_fmt yuv420p -profile:v high \
 -crf:v:0 20 -maxrate:v:0 7000k -bufsize:v:0 14000k \
 -crf:v:1 21 -maxrate:v:1 3500k -bufsize:v:1 7000k \
 -crf:v:2 22 -maxrate:v:2 1500k -bufsize:v:2 3000k \
 -g 120 -keyint_min 120 -sc_threshold 0 -force_key_frames "expr:gte(t,n_forced*4)" \
 -c:a aac -ac 2 -b:a:0 160k -b:a:1 160k -b:a:2 128k \
 -f hls -hls_time 4 -hls_playlist_type vod -hls_list_size 0 -hls_segment_type fmp4 \
 -hls_flags independent_segments -hls_fmp4_init_filename init.mp4 \
 -hls_segment_filename "%v/seg_%03d.m4s" -master_pl_name master.m3u8 \
 -var_stream_map "v:0,a:0,name:1080 v:1,a:1,name:720 v:2,a:2,name:480" "%v/index.m3u8"
# Posters in img/showreel: the 2.39 picture (no bars) from the 4K source, resized to 960 and 1600 wide.
for spec in jack:4.9 piggy:15.47 waterfall:86.47 monkeyman:148.47; do
  n=${spec%%:*}; t=${spec##*:}
  for w in 960 1600; do
    ffmpeg -v error -y -ss "$t" -i "$S" -frames:v 1 -vf "crop=3840:1612:0:264,scale=$w:-2:flags=lanczos" -q:v 3 "sr-$n-$w.jpg"
  done
done
echo DONE
