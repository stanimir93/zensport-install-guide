// Films player.html frame by frame into videos/*.mp4 and adds the narration from .build/audio.
//   PLAYWRIGHT=<path to playwright-core> CHROMIUM=<browser executable> node tools/render.cjs
// Needs ffmpeg. Each video is filmed in two halves side by side, then joined.
const {spawn,execFileSync}=require('child_process'),fs=require('fs'),path=require('path');
const pw=require(process.env.PLAYWRIGHT||'playwright-core'),root=path.join(__dirname,'..'),B=root+'/.build',FPS=30,PARTS=2,VOICE_AT=.35;
fs.mkdirSync(B,{recursive:true});fs.mkdirSync(root+'/videos',{recursive:true});
const run=(...a)=>new Promise((r,j)=>{const p=spawn('ffmpeg',['-y','-v','error',...a.map(String)],{stdio:['ignore','inherit','inherit']});p.on('close',c=>c?j(new Error('ffmpeg '+c)):r())});
const keys=['ios-en','ios-ro','android-en','android-ro'],clips=k=>fs.readdirSync(`${B}/audio/${k}`).filter(f=>f.endsWith('.wav')).sort((a,b)=>parseInt(a)-parseInt(b)).map(f=>`${B}/audio/${k}/${f}`);
const secs=f=>+execFileSync('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',f]);
fs.writeFileSync(root+'/timings.js','// Seconds of narration per scene, written by tools/render.cjs\nwindow.GUIDE_TIMINGS='+JSON.stringify(Object.fromEntries(keys.map(k=>[k,clips(k).map(f=>+secs(f).toFixed(2))])))+';\n');
async function page(k){const [os,lang]=k.split('-'),br=await pw.chromium.launch({executablePath:process.env.CHROMIUM,args:['--allow-file-access-from-files']});
 const p=await br.newPage({viewport:{width:540,height:960},deviceScaleFactor:2});await p.goto(`file://${root}/player.html?os=${os}&lang=${lang}&capture`);await p.evaluate(()=>guide.ready);return {br,p}}
async function part(k,n){const {br,p}=await page(k);try{const D=await p.evaluate(()=>guide.duration),N=Math.round(D*FPS),a=Math.round(N*n/PARTS),b=Math.round(N*(n+1)/PARTS);
 const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-c:v','mjpeg','-framerate',FPS,'-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-threads','1','-preset','fast','-crf','20','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',`${B}/${k}-${n}.mp4`],{stdio:['pipe','inherit','inherit']});
 const done=new Promise((r,j)=>ff.on('close',c=>c?j(new Error('ffmpeg '+c)):r()));let key,buf;
 for(let i=a;i<b;i++){const now=await p.evaluate(t=>guide.render(t),i/FPS);if(now!==key){buf=await p.screenshot({type:'jpeg',quality:94});key=now}if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r))}
 ff.stdin.end();await done;
 if(!n){await p.evaluate(()=>guide.render(2.5));await p.screenshot({path:`${root}/videos/${name(k)}.jpg`,type:'jpeg',quality:80})}
 return {D,starts:await p.evaluate(()=>guide.starts)}}finally{await br.close()}}
const name=k=>`zensport-${k.replace('ios','iphone')}`;
async function video(k){const [{D,starts}]=await Promise.all(Array.from({length:PARTS},(_,n)=>part(k,n)));
 fs.writeFileSync(`${B}/${k}.txt`,Array.from({length:PARTS},(_,n)=>`file '${k}-${n}.mp4'`).join('\n'));
 const c=clips(k),delay=c.map((_,i)=>`[${i+1}]aresample=48000,adelay=${Math.round((starts[i]+VOICE_AT)*1000)}[a${i}]`).join(';');
 await run('-f','concat','-i',`${B}/${k}.txt`,...c.flatMap(f=>['-i',f]),'-filter_complex',`${delay};${c.map((_,i)=>`[a${i}]`).join('')}amix=${c.length}:normalize=0,loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000,apad[a]`,'-map','0:v','-map','[a]','-t',D,'-c:v','copy','-c:a','aac','-b:a','128k','-movflags','+faststart',`${root}/videos/${name(k)}.mp4`);
 console.log(name(k),D+'s')}
Promise.all(keys.map(video)).then(()=>fs.writeFileSync(root+'/durations.js','// Length of each video in seconds, written by tools/render.cjs\nwindow.VIDEO_SECONDS='+JSON.stringify(Object.fromEntries(keys.map(k=>[k.replace('ios','iphone'),Math.round(secs(`${root}/videos/${name(k)}.mp4`))])))+';\n')).catch(e=>{console.error(e);process.exit(1)});
