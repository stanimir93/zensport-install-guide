// The site in one language (from <html lang>): one question, then the video or the step-by-step
// version for that phone, with a big switch between them. Everything lives in the address, so the phone's
// back button works and any place can be sent as a link:
//   (nothing) the question    #iphone the video    #iphone-3 step 3    #steps the question, then steps
const lang=document.documentElement.lang,C={
en:{q:'What phone do you have?',p:'Then we show you how to put ZenSport on your home screen.',change:'Change phone',video:'Video',steps:'Slides',len:s=>`${s} sec, sound`,count:n=>`${n} steps`,how:'How do you want to see it?',written:'The steps in writing',dl:'Download the video',voice:'The voice in the video is computer-generated.',back:'Back',next:'Next',again:'Start again',step:(a,b)=>`Slide ${a} of ${b}`},
ro:{q:'Ce telefon ai?',p:'Apoi îți arătăm cum pui ZenSport pe ecranul principal.',change:'Schimbă telefonul',video:'Video',steps:'Pas cu pas',len:s=>`${s} s, cu sunet`,count:n=>`${n} pași`,how:'Cum vrei să vezi?',written:'Pașii în scris',dl:'Descarcă videoclipul',voice:'Vocea din videoclip este generată de computer.',back:'Înapoi',next:'Înainte',again:'De la început',step:(a,b)=>`Pasul ${a} din ${b}`}}[lang];
const phones={iphone:{name:'iPhone',os:'ios',art:'<rect x="1.5" y="1.5" width="45" height="89" rx="11"/><path d="M19 9h10M18 84h12"/>'},android:{name:'Android',os:'android',art:'<rect x="1.5" y="1.5" width="45" height="89" rx="6"/><circle cx="24" cy="9" r="1.5"/><path d="M18 84h12"/>'}};
const page=document.getElementById('page'),still=matchMedia('(prefers-reduced-motion: reduce)');

// The animated phone of the step-by-step version, kept between steps
const box=document.createElement('div'),fit=document.createElement('div');box.className='stagebox';box.setAttribute('aria-hidden','true');fit.className='fit';box.append(fit);
const resize=()=>{fit.style.transform=`scale(${Math.min(box.clientWidth/540,box.clientHeight/672)}) translateX(-50%)`};new ResizeObserver(resize).observe(box);
let guide=null,drawn='',step=0,t0=0;const reached={};

const header=left=>`<div class="top">${left}<nav class="seg" aria-label="Language / Limbă">${['en','ro'].map(l=>`<a href="../${l}/${location.hash}" lang="${l}" ${l==lang?'aria-current="page"':''}>${l.toUpperCase()}</a>`).join('')}</nav></div>`;

function show(moved){
 const hash=location.hash.slice(1),[id,n]=hash.split('-'),d=phones[id],T=d&&GUIDE_TEXTS[d.os][lang],last=d&&T.length-1;
 step=d&&n?Math.min(last,Math.max(1,parseInt(n)||1)):0;document.body.className=step?'steps':d?'video':'';
 if(!d)page.innerHTML=`${header('<img src="../assets/zensport-black.svg" alt="ZenSport">')}<main class="ask"><h1 tabindex="-1">${C.q}</h1><p>${C.p}</p><div class="pick">${Object.entries(phones).map(([k,x])=>`<a href="#${k}${hash=='steps'?'-1':''}"><svg viewBox="0 0 48 92" aria-hidden="true">${x.art}</svg>${x.name}<i aria-hidden="true">→</i></a>`).join('')}</div></main>`;
 else{
  if(step)reached[id]=step;
  const top=`${header(`<a class="btn quiet change" href="#${step?'steps':''}"><span aria-hidden="true">←</span>${C.change}</a>`)}<nav class="switch" aria-label="${C.how}"><a href="#${id}" ${step?'':'aria-current="page"'}><svg class="solid" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z"/></svg><span>${C.video} <small>${C.len(VIDEO_SECONDS[id+'-'+lang])}</small></span></a><a href="#${id}-${reached[id]||1}" ${step?'aria-current="page"':''}><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="13" height="14"/><path d="M19 7v10M22 9v6"/></svg><span>${C.steps} <small>${C.count(last)}</small></span></a></nav>`;
  if(step){
   if(drawn!=d.os){guide=mountGuide(fit,{os:d.os,lang,bare:true,base:'../'});drawn=d.os}
   page.innerHTML=`${top}<main class="onestep"><div class="text"><div class="count">${d.name} · ${C.step(step,last)}</div><h1 tabindex="-1">${T[step][0]}</h1><p>${T[step][1]}</p></div>
<div class="act"><a class="btn quiet" href="#${step>1?`${id}-${step-1}`:'steps'}">${C.back}</a><a class="btn" href="#${id}-${step<last?step+1:1}">${step<last?C.next:C.again}</a></div></main>`;
   page.querySelector('main').prepend(box);t0=performance.now();resize()}
  else{const f=`../videos/zensport-${id}-${lang}`;
   page.innerHTML=`${top}<main class="watch"><h1 class="sr" tabindex="-1">${d.name}</h1><video controls playsinline preload="auto" poster="${f}.jpg" src="${f}.mp4" aria-label="${d.name}"></video>
<div class="more"><h2>${C.written}</h2><ol>${T.slice(1).map(([h,p])=>`<li>${h}${p?`<span>${p}</span>`:''}</li>`).join('')}</ol><a class="btn quiet" href="${f}.mp4" download>${C.dl}</a><p>${C.voice}</p></div></main>`;
   // They have just tapped, so the video may start with sound
   if(moved)page.querySelector('video').play().catch(()=>{})}}
 if(moved){scrollTo(0,0);page.querySelector('h1').focus({preventScroll:true})}}

// The current step plays on repeat, with a short pause; people who prefer no motion get its key moment
(function loop(now){if(step&&guide){const a=guide.starts[step],b=guide.starts[step+1]??guide.duration;
 guide.render(still.matches?b-(step==guide.starts.length-1?.2:1):a+Math.min(((now-t0)/1000)%(b-a+.6),b-a-.62))}requestAnimationFrame(loop)})(performance.now());
addEventListener('hashchange',()=>show(true));show(false);
