# tail.sh <film id> <mp4> <label time> : re-render from the last keyframe before the label, splice onto the untouched head
S=/tmp/claude-0/s/716906598024/scratchpad; export NODE_PATH=$(npm root -g):$S/lib/node_modules; F="$2"; W=$S/tl/$1; mkdir -p $W/f; cd $S/stage
R=$(ffprobe -v error -select_streams v -show_entries stream=r_frame_rate -of csv=p=0 "$F"); R=${R%/1}; N=$(ffprobe -v error -select_streams v -show_entries stream=nb_frames -of csv=p=0 "$F")
K=$(ffprobe -v error -select_streams v -skip_frame nokey -show_entries frame=pts_time -of csv=p=0 "$F" | python3 -c "import sys;print(max(float(x.strip(', \n')) for x in sys.stdin if float(x.strip(', \n'))<=$3))"); I=$(python3 -c "print(round($K*$R))")
H=$(( (I+N)/2 )); node render2.js $1 frames $I $H $R $W/f & node render2.js $1 frames $H $N $R $W/f & wait
ffmpeg -v error -y -framerate $R -start_number $I -i $W/f/%05d.jpg -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -threads 6 -crf 20 -preset medium -profile:v high -colorspace bt709 -color_primaries bt709 -color_trc bt709 $W/t.ts
ffmpeg -v error -y -i "$F" -map 0:v -c copy -frames:v $I -bsf:v h264_mp4toannexb $W/h.ts
ffmpeg -v error -y -i "concat:$W/h.ts|$W/t.ts" -i "$F" -map 0:v -map 1:a -c copy -movflags +faststart $W/out.mp4
echo "$1 from $K frame $I/$N -> $(ffprobe -v error -count_frames -select_streams v -show_entries stream=nb_read_frames,duration -of csv=p=0 $W/out.mp4)"
