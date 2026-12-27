// The site in one language (from <html lang>): one question, then the video for that phone.
// The answer lives in the address (#iphone, #android), so the phone's back button works too.
const lang=document.documentElement.lang,C={
en:{q:'What phone do you have?',p:'Then we show you a short video on how to put ZenSport on your home screen.',back:'Change phone',steps:'The steps in writing',dl:'Download the video',voice:'The voice in the video is computer-generated.'},
ro:{q:'Ce telefon ai?',p:'Apoi îți arătăm un videoclip scurt despre cum pui ZenSport pe ecranul principal.',back:'Schimbă telefonul',steps:'Pașii în scris',dl:'Descarcă videoclipul',voice:'Vocea din videoclip este generată de computer.'}}[lang];
const phones={iphone:{name:'iPhone',os:'ios',art:'<rect x="1.5" y="1.5" width="45" height="89" rx="11"/><path d="M19 9h10M18 84h12"/>'},android:{name:'Android',os:'android',art:'<rect x="1.5" y="1.5" width="45" height="89" rx="6"/><circle cx="24" cy="9" r="1.5"/><path d="M18 84h12"/>'}};
const page=document.getElementById('page');
const chosen=()=>phones[location.hash.slice(1)]?location.hash.slice(1):null;
function show(moved){const id=chosen(),d=phones[id],hash=id?'#'+id:'';
 const top=`<div class="top"><img src="../assets/zensport-black.svg" alt="ZenSport"><nav class="seg" aria-label="Language / Limbă">${['en','ro'].map(l=>`<a href="../${l}/${hash}" lang="${l}" ${l==lang?'aria-current="page"':''}>${l.toUpperCase()}</a>`).join('')}</nav></div>`;
 if(!d)page.innerHTML=`${top}<main class="ask"><h1 tabindex="-1">${C.q}</h1><p>${C.p}</p><div class="pick">${Object.entries(phones).map(([k,x])=>`<a href="#${k}"><svg viewBox="0 0 48 92" aria-hidden="true">${x.art}</svg>${x.name}<i aria-hidden="true">→</i></a>`).join('')}</div></main>`;
 else{const f=`../videos/zensport-${id}-${lang}`;
  page.innerHTML=`${top}<main class="watch"><div class="bar"><h1 tabindex="-1">${d.name}</h1><a class="btn quiet" href="#"><span aria-hidden="true">←</span>${C.back}</a></div>
<video controls playsinline preload="auto" poster="${f}.jpg" src="${f}.mp4" aria-label="${d.name}"></video>
<div class="more"><h2>${C.steps}</h2><ol>${GUIDE_TEXTS[d.os][lang].slice(1).map(([h,p])=>`<li>${h}${p?`<span>${p}</span>`:''}</li>`).join('')}</ol><a class="btn quiet" href="${f}.mp4" download>${C.dl}</a><p>${C.voice}</p></div></main>`;
  // They have just tapped their phone, so the video may start with sound
  if(moved)page.querySelector('video').play().catch(()=>{})}
 if(moved){scrollTo(0,0);page.querySelector('h1').focus({preventScroll:true})}}
addEventListener('hashchange',()=>show(true));show(false);
