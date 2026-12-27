// Makes the media for portal.zensport.ro/install: one short silent clip and still per step, and lighter
// copies of the narrated videos. Run after tools/render.cjs, with the same PLAYWRIGHT and CHROMIUM.
//   node tools/render-app.cjs <zensport checkout>/frontend/public/media/install
const {spawn}=require('child_process'),fs=require('fs'),path=require('path');
const pw=require(process.env.PLAYWRIGHT||'playwright-core'),root=path.join(__dirname,'..'),out=path.resolve(process.argv[2]),FPS=30;fs.mkdirSync(out,{recursive:true});
const wait=p=>new Promise((r,j)=>p.on('close',c=>c?j(new Error('ffmpeg '+c)):r()));
const x264=['-c:v','libx264','-threads','1','-preset','slow','-pix_fmt','yuv420p','-movflags','+faststart'];
async function steps(os,lang){
 const br=await pw.chromium.launch({executablePath:process.env.CHROMIUM,args:['--allow-file-access-from-files']}),name=`${os=='ios'?'iphone':os}-${lang}`;
 try{const p=await br.newPage({viewport:{width:540,height:672},deviceScaleFactor:4/3});await p.goto(`file://${root}/player.html?capture`);
 // No narration here, so every step runs at its own short length
 const starts=await p.evaluate(async o=>{window.GUIDE_TIMINGS={};window.guide=mountGuide(document.getElementById('root'),{...o,bare:true});await guide.ready;return [...guide.starts,guide.duration]},{os,lang});
 for(let s=1;s<starts.length-1;s++){const a=starts[s],b=starts[s+1],last=s==starts.length-2,file=`${out}/${name}-${s}`;
  const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-c:v','mjpeg','-framerate',FPS,'-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-crf','24',...x264,'-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',file+'.mp4'],{stdio:['pipe','inherit','inherit']}),done=wait(ff);let key,buf;
  for(let i=0;i<(b-a+.6)*FPS;i++){const now=await p.evaluate(t=>guide.render(t),a+Math.min(i/FPS,b-a-.62));if(now!==key){buf=await p.screenshot({type:'jpeg',quality:94});key=now}if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r))}
  ff.stdin.end();await done;await p.evaluate(t=>guide.render(t),last?a+2.2:b-1.05);await p.screenshot({path:file+'.jpg',type:'jpeg',quality:78})}
 }finally{await br.close()}}
async function video(phone,lang){const f=`${root}/videos/zensport-${phone}-${lang}`;
 await Promise.all([wait(spawn('ffmpeg',['-y','-v','error','-i',f+'.mp4','-vf','scale=720:-2','-crf','24',...x264,'-c:a','copy',`${out}/${phone}-${lang}.mp4`],{stdio:'inherit'})),wait(spawn('ffmpeg',['-y','-v','error','-i',f+'.jpg','-vf','scale=720:-2','-q:v','4',`${out}/${phone}-${lang}.jpg`],{stdio:'inherit'}))])}
const langs=['en','ro'];Promise.all(langs.flatMap(l=>[steps('ios',l),steps('android',l),video('iphone',l),video('android',l)])).catch(e=>{console.error(e);process.exit(1)});
