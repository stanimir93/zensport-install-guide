// The texts and the animated phone, shared by the prototype, the video pages and the MP4 renderer.
window.GUIDE_TEXTS={
ios:{en:[
 ['ZenSport on your iPhone','Put the icon on your home screen. It takes under a minute.'],
 ['Open <em>portal.zensport.ro</em> in Safari','Link opened inside WhatsApp or Facebook? Open it in <b>Safari</b> first.'],
 ['Tap the menu next to the address','No such button on your iPhone? Tap <b>•••</b> or the Share icon instead.'],
 ['Tap <em>Share</em>','List of options already open? Skip this step.'],
 ['Tap <em>Add to Home Screen</em>','Scroll down the list to find it.'],
 ['Tap <em>Add</em>','Leave <b>Open as Web App</b> switched on.'],
 ['Done! Open ZenSport from its icon','If it asks, sign in once more.']],
ro:[
 ['ZenSport pe iPhone-ul tău','Pune pictograma pe ecranul principal. Durează sub un minut.'],
 ['Deschide <em>portal.zensport.ro</em> în Safari','Linkul s-a deschis în WhatsApp sau Facebook? Deschide-l mai întâi în <b>Safari</b>.'],
 ['Apasă pe meniul de lângă adresă','Nu ai acest buton pe iPhone? Apasă pe <b>•••</b> sau pe pictograma Partajați.'],
 ['Apasă pe <em>Partajați</em>','Lista de opțiuni e deja deschisă? Sari peste acest pas.'],
 ['Apasă pe <em>Adăugați la ecranul principal</em>','Derulează lista în jos ca să găsești opțiunea.'],
 ['Apasă pe <em>Adăugați</em>','Lasă activată opțiunea <b>Deschideți ca aplicație web</b>.'],
 ['Gata! Deschide ZenSport cu o apăsare pe pictogramă','Dacă ți se cere, autentifică-te încă o dată.']]},
android:{en:[
 ['ZenSport on your Android phone','Put the icon on your home screen. It takes under a minute.'],
 ['Open <em>portal.zensport.ro</em> in Chrome','Link opened inside WhatsApp or Facebook? Open it in <b>Chrome</b> first.'],
 ['Tap the three dots at the top right',''],
 ['Tap <em>Install and create shortcut</em>','On some phones it is called <b>Add to Home screen</b> or <b>Install app</b>.'],
 ['Tap <em>Install</em>','If Chrome asks again, tap <b>Install</b> once more.'],
 ['Done! Open ZenSport from its icon','If it asks, sign in once more.']],
ro:[
 ['ZenSport pe telefonul tău Android','Pune pictograma pe ecranul de pornire. Durează sub un minut.'],
 ['Deschide <em>portal.zensport.ro</em> în Chrome','Linkul s-a deschis în WhatsApp sau Facebook? Deschide-l mai întâi în <b>Chrome</b>.'],
 ['Apasă pe cele trei puncte din dreapta sus',''],
 ['Apasă pe <em>Instalează și creează o comandă rapidă</em>','Uneori se numește <b>Adaugă pe ecran pornire</b> sau <b>Instalează aplicația</b>.'],
 ['Apasă pe <em>Instalează</em>','Dacă Chrome întreabă din nou, apasă încă o dată pe <b>Instalează</b>.'],
 ['Gata! Deschide ZenSport cu o apăsare pe pictogramă','Dacă ți se cere, autentifică-te încă o dată.']]}};
// Draws the guide into `root`; render(seconds) shows any moment of it.
window.mountGuide=(root,{os,lang,bare=false,base=''})=>{const ios=os=='ios';
const T=GUIDE_TEXTS[os][lang];
const L={en:{share:'Share',a2h:'Add to Home Screen',web:'Open as Web App',add:'Add',ics:'Install and create shortcut',ins:'Install',cs:'Create shortcut',csd:'Shortcuts open in Chrome'},
ro:{share:'Partajați',a2h:'Adăugați la ecranul principal',web:'Deschideți ca aplicație web',add:'Adăugați',ics:'Instalează și creează o comandă rapidă',ins:'Instalează',cs:'Creează o comandă rapidă',csd:'Comenzile rapide se deschid în Chrome'}}[lang];
// Each scene lasts as long as it needs, or as long as its narration
const min=ios?[3.8,5.2,5.2,3.8,5.4,5.6,7.5]:[3.8,5.2,4.2,5.8,5.4,7.6],voice=(window.GUIDE_TIMINGS||{})[os+'-'+lang]||[];
const len=min.map((m,i)=>Math.max(m,(voice[i]||0)+1.4)),S=[];let END=0;for(const d of len){S.push(+END.toFixed(3));END+=d}
const shareI='<svg class="l" viewBox="0 0 24 24" width="24"><path d="M12 15V3M8 6.5 12 2.7l4 3.8M8 10H6v11h12V10h-2"/></svg>';
const plusI='<svg class="l" viewBox="0 0 24 24" width="24"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M12 8v8M8 12h8"/></svg>';
const instI='<svg class="l" viewBox="0 0 24 24" width="24"><path d="M13 4H6v17h12v-8M9 18h6M18 3v7M15 7.5l3 3 3-3"/></svg>';
const dots='<svg viewBox="0 0 24 24" width="24" fill="#333"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>';
const sig=c=>`<svg viewBox="0 0 62 14" fill="${c}"><rect x="0" y="9" width="3" height="5" rx="1"/><rect x="5" y="6" width="3" height="8" rx="1"/><rect x="10" y="3" width="3" height="11" rx="1"/><rect x="15" y="0" width="3" height="14" rx="1"/><rect x="30" y="1" width="27" height="12" rx="4"/><rect x="58.5" y="5" width="2" height="4" rx="1"/></svg>`;
const status=c=>`<div class="status" style="color:${c}"><span>9:41</span>${sig(c)}</div>`;
const ph=(w,i=1)=>`<div class="row">${i?'<span class="ic"><i class="ph" style="width:22px;height:22px"></i></span>':''}<i class="ph" style="width:${w}px"></i></div>`;
const site=`<div class="site" style="background-image:url(${base}assets/site-${lang}.png)"></div>`;
const icon=ios?'apple-touch-icon.png':'icon-maskable-512x512.png';
let apps='';const col=x=>27+x*90.7,rowY=y=>84+y*104;
for(let y=0;y<4;y++)for(let x=0;x<4;x++)if(y*4+x<13)apps+=`<div class="app" style="left:${col(x)}px;top:${rowY(y)}px"><u></u></div>`;
const IX=col(1),IY=rowY(3);
const home=`<div id="home">${status('#fff')}${apps}<div class="app" id="zi" style="left:${IX}px;top:${IY}px"><img src="${base}assets/${icon}"><span>ZenSport</span></div><div class="dock"></div>${[0,1,2,3].map(x=>`<div class="app" style="left:${col(x)}px;bottom:26px"><u></u></div>`).join('')}</div>`;
const browser=ios?`<div id="chrome" style="left:0;top:0;width:390px;height:844px">${status('#111')}
 <div class="glass" style="left:16px;top:768px;width:52px"><svg class="l" viewBox="0 0 24 24" width="24"><path d="M15 5l-7 7 7 7"/></svg></div>
 <div class="glass" style="left:78px;top:768px;width:234px;font-size:17px">portal.zensport.ro<svg class="l" style="position:absolute;left:16px" viewBox="0 0 24 24" width="24"><path d="M3 6h18M3 12h18M3 18h12"/></svg></div>
 <div class="glass" style="left:322px;top:768px;width:52px"><svg class="l" viewBox="0 0 24 24" width="24"><rect x="3" y="8" width="13" height="13" rx="3"/><path d="M8 4h9a4 4 0 0 1 4 4v9"/></svg></div></div>
 <div id="menu" class="card" style="left:78px;top:532px;width:252px;border-radius:26px;box-shadow:0 10px 40px #0004;padding:8px 0;transform-origin:30px 100%"><div class="row" style="font-weight:500"><span class="ic">${shareI}</span>${L.share}</div>${ph(130)}${ph(96)}${ph(142)}</div>`
:`<div id="chrome" style="left:0;top:0;width:390px;height:92px;background:#fff">${status('#222')}<div style="position:absolute;left:14px;top:42px;width:290px;height:42px;border-radius:21px;background:#eceff4;padding:0 18px;line-height:42px;font-size:16px">portal.zensport.ro</div><div style="position:absolute;left:315px;top:52px;width:21px;height:21px;border:2px solid #333;border-radius:5px;font:600 12px/17px Inter;text-align:center">1</div><div style="position:absolute;left:350px;top:51px">${dots}</div></div>
 <div id="menu" class="card" style="left:74px;top:44px;width:308px;border-radius:14px;box-shadow:0 8px 34px #0005;padding:8px 0;transform-origin:100% 0">${ph(110)}${ph(140)}${ph(92)}${ph(128)}<div class="row" style="font-weight:500;line-height:1.25;height:64px;font-size:16px"><span class="ic">${instI}</span>${L.ics}</div>${ph(120)}${ph(84)}</div>`;
const sheets=ios?`<div id="sh1" class="sheet" style="top:330px;height:514px;padding:22px 16px 0;overflow:hidden">
 <div style="display:flex;gap:12px;align-items:center;height:48px"><img src="${base}assets/apple-touch-icon.png" width="44" style="border-radius:10px"><div style="font-size:16px;line-height:1.3"><b style="font-weight:600">ZenSport</b><br><span style="color:#6b7280">portal.zensport.ro</span></div></div>
 <div style="position:absolute;left:16px;right:16px;top:86px;bottom:0;overflow:hidden"><div id="lst"><div style="display:flex;gap:18px;height:96px">${'<i class="ph" style="width:64px;height:64px;border-radius:15px;flex:none"></i>'.repeat(5)}</div>
 <div class="card">${ph(96)}${ph(150)}${ph(120)}</div><div class="card" style="margin-top:16px">${ph(132)}<div class="row" style="font-weight:500"><span class="ic">${plusI}</span>${L.a2h}</div>${ph(104)}${ph(140)}</div></div></div></div>
 <div id="sh2" class="sheet" style="top:64px;height:780px"><div style="position:absolute;left:18px;top:18px;width:44px;height:44px;border-radius:50%;background:#fff;display:grid;place-items:center"><svg class="l" viewBox="0 0 24 24" width="22"><path d="M5 5l14 14M19 5 5 19"/></svg></div>
 <div style="position:absolute;right:18px;top:18px;height:44px;width:108px;border-radius:22px;background:#0a7aff;color:#fff;font-weight:600;font-size:17px;line-height:44px;text-align:center">${L.add}</div>
 <div class="card" style="position:absolute;left:16px;right:16px;top:86px;height:92px;display:flex;align-items:center;gap:14px;padding:0 16px"><img src="${base}assets/apple-touch-icon.png" width="60" style="border-radius:14px"><div style="font-size:18px;line-height:1.4">ZenSport<br><span style="color:#6b7280;font-size:15px">portal.zensport.ro</span></div></div>
 <div class="card" style="position:absolute;left:16px;right:16px;top:196px;height:60px;display:flex;align-items:center;justify-content:space-between;padding:0 16px;font-size:17px">${L.web}<span style="width:58px;height:30px;border-radius:15px;background:#34c759;position:relative"><i style="position:absolute;right:2px;top:2px;width:34px;height:26px;border-radius:13px;background:#fff"></i></span></div></div>`
:`<div id="sh1" class="sheet" style="top:534px;height:310px;background:#fff;padding:26px 20px"><div style="font-size:20px;line-height:1.25;font-weight:600;height:50px">${L.ics}</div>
 <div style="display:flex;gap:16px;align-items:center;height:84px;margin-top:8px"><img src="${base}assets/icon-maskable-512x512.png" width="48" style="border-radius:50%"><div style="font-size:18px;line-height:1.4;font-weight:600">${L.ins}<br><span style="color:#6b7280;font-size:15px;font-weight:400">ZenSport</span></div></div>
 <div style="display:flex;gap:16px;align-items:center;height:84px"><span style="width:48px;height:48px;border-radius:50%;background:#eceff4;display:grid;place-items:center;flex:none">${plusI}</span><div style="font-size:18px;line-height:1.4">${L.cs}<br><span style="color:#6b7280;font-size:15px">${L.csd}</span></div></div></div>`;
root.innerHTML='<div id="stage"></div>';const stage=root.firstChild;stage.className=os+(bare?' bare':'');
stage.innerHTML=`<img id="logo" src="${base}assets/zensport-white.svg"><div id="os">${ios?'iPhone':'Android'}</div><div id="bar">${S.slice(1).map(()=>'<i><b></b></i>').join('')}</div>
${T.map(([h,p],i)=>`<div class="cap"><h1>${h}</h1><p>${p}</p>${i?'':`<small>${lang=='ro'?'Voce generată de computer':'Computer-generated voice'}</small>`}</div>`).join('')}
<div id="area"><div id="phone"><div id="scr">${home}<div id="web" style="inset:0;background:#f2f2f4">${site}</div>${browser}<div id="dim"></div>${sheets}<div id="launch">${status('#111')}<div class="site" style="top:${ios?54:36}px;background-image:url(${base}assets/site-${lang}.png)"></div></div><div class="hl" id="hl"></div><div id="rip"></div><div id="dot"></div></div></div></div>`;
const $=s=>stage.querySelector(s),caps=[...stage.querySelectorAll('.cap')],bars=[...stage.querySelectorAll('#bar b')];
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ease=x=>x<.5?4*x**3:1-(-2*x+2)**3/2,out=x=>1-(1-x)**3;
const P=(t,a,d)=>ease(cl((t-a)/d)),mix=(a,b,k)=>a+(b-a)*k;
const f=n=>n.toFixed(4),st=(e,o)=>{e=typeof e=='string'?$(e):e;for(const k in o)e.style[k]=o[k]};
// Camera: [time, scale, centre y on the phone]
const full=[.75,434],low=[1.2,868-272],top_=[1.2,268];
const cam=ios?[[0,...full],[S[2]-.1,...low],[S[5]+.1,...top_],[S[6],...full]]:[[0,...full],[S[2]-.1,...top_],[S[4]+.1,...low],[S[5],...full]];
// Taps: [time, x, y, highlight box [x,y,w,h,r], highlight start]
const taps=ios?[
 [S[3]-.8,106,794,[80,770,52,48,24],S[2]+1.2],
 [S[4]-.9,276,568,[82,540,244,56,20],S[3]+.4],
 [S[5]-.9,336,0,null,S[4]+2.6],
 [S[6]-.8,358,122,[262,79,114,50,25],S[5]+3],
 [S[6]+3.1,IX+32,IY+32,null,0]]
:[[S[3]-.8,362,63,[341,42,42,42,21],S[2]+1],
 [S[4]-.9,350,318,[78,277,300,62,12],S[3]+1],
 [S[5]-.9,330,660,[10,622,370,76,16],S[4]+1.2],
 [S[5]+3.1,IX+32,IY+32,null,0]];
if(ios){const y=330+86+96+168+16+56-150;taps[2][2]=y+28;taps[2][3]=[18,y,354,56,16]}
const render=t=>{
 caps.forEach((c,i)=>{const a=S[i],b=S[i+1]??1e9,k=i?out(cl((t-a-.12)/.4)):1,x=out(cl((t-b+.12)/.24));st(c,{opacity:f(k*(1-x)),transform:`translateY(${f(18*(1-k)-10*x)}px)`})});
 bars.forEach((b,i)=>{b.style.transform=`scaleX(${f(cl((t-S[i+1])/.5))})`});
 let c=cam[0].slice(1);for(let i=1;i<cam.length;i++){const k=P(t,cam[i][0],.8);c=[mix(c[0],cam[i][1],k),mix(c[1],cam[i][2],k)]}
 st('#phone',{transform:`translateY(${f(336-c[1]*c[0])}px) scale(${f(c[0])})`});
 const last=S.length-1,H=S[last];
 // Browser opens over the home screen, and goes away once the icon is added
 const w=P(t,S[1]-.2,.6),g=P(t,H-.1,.5),v=w*(1-g);
 for(const e of['#web','#chrome'])st(e,{opacity:f(v),transform:e=='#web'?`scale(${f(mix(.9,1,v))})`:'none'});
 const m0=taps[0][0]+.2,m1=taps[1][0]+.2,m=out(cl((t-m0)/.3))*(1-cl((t-m1)/.2));
 st('#menu',{opacity:f(m),transform:`scale(${f(mix(.6,1,m))})`});
 const up=(a,b,h)=>`translateY(${f(h*(1-P(t,a,.55)*(1-P(t,b,.45))))}px)`;
 const e1=taps[2][0]+.2;
 st('#sh1',{transform:up(m1+.1,e1,540)});
 if(ios){st('#sh2',{transform:up(e1,taps[3][0]+.2,800)});st('#lst',{transform:`translateY(${f(-150*P(t,S[4]+1.2,1.1))}px)`})}
 const dEnd=ios?taps[3][0]+.2:e1;st('#dim',{opacity:f(.35*P(t,m1+.1,.4)*(1-P(t,dEnd,.4)))});
 // The icon: shown in the intro as the goal, then lands for real
 const land=H+.5,k=cl((t-land)/.55),pop=k<=0?0:1+2.2*(k-1)**3+1.2*(k-1)**2;
 const intro=t<S[1]+.6;const zi=intro?out(cl((t-.7)/.5)):pop;
 st('#zi',{opacity:f(intro?cl((t+.0-.7)/.2):cl(k*4)),transform:`scale(${f(t<.05&&intro?1:mix(.3,1,zi))})`});
 const go=taps.at(-1)[0]+.2,L1=P(t,go,.5);st('#launch',{opacity:f(cl(L1*4)),transform:`scale(${f(mix(.16,1,L1))})`,transformOrigin:`${IX+32}px ${IY+32}px`,borderRadius:f(120*(1-L1))+'px'});
 // Finger and highlight
 let d={opacity:'0'},r={opacity:'0'},h={opacity:'0'};
 if(t>1.5&&t<S[1]-.2){const b=(t-1.5)/1;h={opacity:f(cl(b*3)*(1-cl((t-S[1]+.5)/.3))),left:IX-9+'px',top:IY-9+'px',width:'82px',height:'82px',borderRadius:ios?'22px':'41px',transform:'none'}}
 if(ios&&t>S[5]+1&&t<S[5]+2.9){h={opacity:f(cl((t-S[5]-1)/.25)*(1-cl((t-S[5]-2.65)/.25))),left:'12px',top:'256px',width:'366px',height:'68px',borderRadius:'22px',transform:'none'}}
 for(const [a,x,y,b,hs] of taps){
  if(t>a-1&&t<a+.6){const i=out(cl((t-a+1)/.6)),o=cl((t-a-.25)/.25),press=1-.25*Math.max(0,1-Math.abs(t-a)/.14);
   d={opacity:f(cl((t-a+1)/.25)*(1-o)),left:f(x+60*(1-i))+'px',top:f(y+90*(1-i))+'px',transform:`scale(${f(press)})`};
   if(t>a){const z=cl((t-a)/.45);r={opacity:f(1-z),left:x+'px',top:y+'px',transform:`scale(${f(1+1.1*z)})`}}}
  if(b&&t>hs&&t<a+.25){const u=(t-hs);h={opacity:f(cl(u/.25)*(1-cl((t-a-.05)/.2))),left:b[0]+'px',top:b[1]+'px',width:b[2]+'px',height:b[3]+'px',borderRadius:b[4]+'px',transform:'none'}}
 }
 st('#dot',d);st('#rip',r);st('#hl',{...h,zIndex:18});
 return [...stage.querySelectorAll('[style]')].map(e=>e.getAttribute('style')).join('|');
};
const ready=Promise.all([document.fonts.load('600 40px Barlow','Aăț'),document.fonts.load('400 20px Inter','Aăț'),document.fonts.load('600 20px Inter','Aăț'),...['site-'+lang+'.png',icon,'zensport-white.svg'].map(s=>{const i=new Image();i.src=base+'assets/'+s;return i.decode()})]).then(()=>document.fonts.ready);
render(0);
return {render,ready,starts:S,duration:+END.toFixed(3)};
};
