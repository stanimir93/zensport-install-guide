// The guide now lives on portal.zensport.ro. Old links keep their language, phone and slide:
//   ro/#iphone-3 opens https://portal.zensport.ro/install/iphone?lang=ro&step=3
(()=>{const ro=/^ro/i.test(document.documentElement.dataset.lang||new URLSearchParams(location.search).get('lang')||navigator.language||'');
const [,phone,step]=location.hash.match(/^#(iphone|android)(?:-(\d+))?$/)||[];
location.replace(`https://portal.zensport.ro/install${phone?'/'+phone:''}?lang=${ro?'ro':'en'}${step?'&step='+step:''}`)})();
