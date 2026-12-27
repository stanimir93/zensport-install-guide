// Both video pages: the language comes from <html lang>
const lang=document.documentElement.lang,C={
en:{h:'Put ZenSport on your phone',p:'Add the icon to your home screen and ZenSport opens like an app. Pick your phone and follow the video.',dl:'Download the video',voice:'The voice in the videos is computer-generated.',step:'Go step by step instead'},
ro:{h:'Pune ZenSport pe telefonul tău',p:'Adaugă pictograma pe ecranul principal și ZenSport se deschide ca o aplicație. Alege-ți telefonul și urmează videoclipul.',dl:'Descarcă videoclipul',voice:'Vocea din videoclipuri este generată de computer.',step:'Mergi pas cu pas'}}[lang];
// The visitor's own phone comes first
const list=/android/i.test(navigator.userAgent)?['android','ios']:['ios','android'];
document.getElementById('page').innerHTML=`<div class="top"><img src="../assets/zensport-black.svg" alt="ZenSport"><nav class="seg" aria-label="Language / Limbă">${['en','ro'].map(l=>`<a href="../${l}/" lang="${l}" ${l==lang?'aria-current="page"':''}>${l.toUpperCase()}</a>`).join('')}</nav></div>
<header><h1>${C.h}</h1><p>${C.p}</p></header><main class="two">${list.map(os=>{const n=os=='ios'?'iPhone':'Android',f=`../videos/zensport-${n.toLowerCase()}-${lang}`;
return `<section id="${os}"><h2>${n}</h2><video controls playsinline preload="metadata" poster="${f}.jpg" src="${f}.mp4" aria-label="${n}"></video><a class="btn quiet" href="${f}.mp4" download>${C.dl}</a>
<ol>${GUIDE_TEXTS[os][lang].slice(1).map(([h,p])=>`<li>${h}${p?`<span>${p}</span>`:''}</li>`).join('')}</ol></section>`}).join('')}</main>
<footer><p>${C.voice} <a href="../?lang=${lang}">${C.step}</a></p></footer>`;
if(location.hash)document.querySelector(location.hash)?.scrollIntoView();
