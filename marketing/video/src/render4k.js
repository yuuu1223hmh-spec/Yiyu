// node render4k.js <film|intro> start end fps out.mp4 [crf]  : 2x device pixels, piped straight into ffmpeg (no frame files)
const {chromium}=require('playwright');const {spawn}=require('child_process');const [,,film,s,e,f,out,crf='17']=process.argv;const v=film[0]==='v';
(async()=>{const b=await chromium.launch({args:['--font-render-hinting=none','--disable-lcd-text']});const p=await b.newPage({viewport:v?{width:1080,height:1920}:{width:1920,height:1080},deviceScaleFactor:2});
 p.on('pageerror',x=>{console.log('ERR',x.message);process.exit(1)});
 await p.goto('http://127.0.0.1:8123/stage/'+(film==='intro'?'stage.html':'stage2.html?f='+film));await p.evaluate(()=>BOOT);
 const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate',f,'-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-preset','veryfast','-threads','2','-crf',crf,'-bf','2',out],{stdio:['pipe','inherit','inherit']});const done=new Promise(r=>ff.on('close',r));
 const c=await p.context().newCDPSession(p);
 for(let i=+s;i<+e;i++){await p.evaluate(t=>seek(t),i/f);const r=await c.send('Page.captureScreenshot',{format:'jpeg',quality:97,optimizeForSpeed:true,clip:{x:0,y:0,width:v?1080:1920,height:v?1920:1080,scale:2}});if(!ff.stdin.write(Buffer.from(r.data,'base64')))await new Promise(r=>ff.stdin.once('drain',r))}
 ff.stdin.end();const code=await done;await b.close();process.exit(code)})();
