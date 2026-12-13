'use strict';
const $=id=>document.getElementById(id);
const root=document.documentElement;
const english=window.sdvigEnglish===true;
const say=(ru,en)=>english?en:ru;
const all=(selector,fn)=>document.querySelectorAll(selector).forEach(fn);
const W=1536,H=1024;
const front=$('front'),back=$('reverse');
const inks=[
 [say('Ультрамарин','Ultramarine'),'#172bbd'],[say('Изумруд','Emerald'),'#00805a'],[say('Фиалка','Violet'),'#7940af'],
 [say('Киноварь','Vermilion'),'#ff4522'],[say('Малина','Magenta'),'#ea246a'],[say('Янтарь','Amber'),'#ffb913'],[say('Уголь','Charcoal'),'#252629']
];
const inkOrder=[0,1,2,3,4,5,6],selected=[0,3],shown=[true,true];
const pigment=n=>inks[selected[n]][1];
const plates=[0,1].map(()=>{
 const layer=document.createElement('canvas');layer.width=W;layer.height=H;
 return layer;
});
const limit=n=>Math.max(-8,Math.min(8,Math.round(n*10)/10));
let dx=0,dy=0,reverse=false,ready=false,drawing=0;
const status=t=>{$('announce').textContent=t};
function installPalette(n){
 const row=$('row'+n);
 const path='M23 1.6C35 .4 45.8 9 46.2 22.2 47 35.1 37.1 46 24.4 46.4 11 46.7 2.1 37.8 1.7 24.5 1.5 12.1 10.5 2 23 1.6Z';
 for(const k of inkOrder){
   const [name,paint]=inks[k];
   const btn=document.createElement('button');
   btn.className='swatch'+(k===5?' sunny':'');
   btn.setAttribute('aria-label',name);btn.title=name;btn.dataset.k=String(k);
   btn.style.setProperty('--paint',paint);
   btn.innerHTML='<svg class="chip" viewBox="0 0 48 48" aria-hidden="true"><path d="'+path+'"/></svg><svg class="ic" aria-hidden="true"><use href="#tick"/></svg>';
   btn.onclick=()=>{
     if(k===selected[1-n])selected[1-n]=selected[n];
     selected[n]=k;shown[n]=true;updateTools();
     for(const i of [0,1])colorLayer(i);
     render();status($('group'+n).textContent+', '+name);
   };
   row.append(btn);
 }
 $('eye'+n).onclick=()=>{
   shown[n]=!shown[n];if(!shown[n])shown[1-n]=true;
   updateTools();render();status($('group'+n).textContent+(shown[n]?' — слой виден':' — слой скрыт'));
 };
}
function updateTools(){
 [0,1].forEach(n=>{
   root.style.setProperty(n?'--b':'--a',pigment(n));
   root.style.setProperty('--script',({3:'#be361a',5:'#8a6100',4:'#b2164d'})[selected[0]]||pigment(0));
   $('choice'+n).textContent=inks[selected[n]][0];
   const eye=$('eye'+n);
   eye.title=shown[n]?say('Скрыть слой','Hide ink'):say('Показать слой','Show ink');
   eye.setAttribute('aria-pressed',String(shown[n]));
   eye.querySelector('use').setAttribute('href',shown[n]?'#seen':'#unseen');
   $('ink'+n).classList.toggle('isOff',!shown[n]);
   all('#row'+n+' button',btn=>btn.setAttribute('aria-pressed',String(+btn.dataset.k===selected[n])));
 });
 $('hideNotice').hidden=shown.every(Boolean);
 $('shift').disabled=!shown[1];
 $('rule').classList.toggle('off',!shown[1]);
 $('hint').textContent=shown[1]?say('Потяни за солнце прямо на открытке.','Drag the sun on the postcard.'):say('Включи слой с солнцем, чтобы его сдвинуть.','Show the sun layer to move it.');
 front.style.cursor=shown[1]?'':'default';
}
/* The red and blue primaries in the source encode the two independent ink masks.
   Subtract each ink's contribution to the other channel before changing its hue. */
function splitArtwork(image){
 const temp=document.createElement('canvas');temp.width=W;temp.height=H;
 const ctx=temp.getContext('2d',{willReadFrequently:true});
 ctx.drawImage(image,0,0,W,H);
 const source=ctx.getImageData(0,0,W,H).data;
 const a=ctx.createImageData(W,H),b=ctx.createImageData(W,H);
 for(let i=0;i<source.length;i+=4){
   const r=255-source[i],v=255-source[i+2];
   a.data[i+3]=Math.max(0,(r-0.026*v-1)*1.075);
   b.data[i+3]=Math.max(0,(v-0.093*r-2)*1.137);
 }
 [a,b].forEach((img,k)=>{
    plates[k].getContext('2d').putImageData(img,0,0);
    colorLayer(k);
 });
}
function colorLayer(n){
 const ctx=plates[n].getContext('2d');
 ctx.save();ctx.globalCompositeOperation='source-in';ctx.fillStyle=pigment(n);ctx.fillRect(0,0,W,H);ctx.restore();
 const preview=$('example'+n).getContext('2d');preview.clearRect(0,0,384,256);preview.drawImage(plates[n],0,0,384,256);
}
function paint(){
 const c=front.getContext('2d');
 c.save();c.fillStyle='#fffdf3';c.fillRect(0,0,W,H);c.globalCompositeOperation='multiply';
 if(shown[0])c.drawImage(plates[0],0,0);
 if(shown[1])c.drawImage(plates[1],Math.round(dx*W/150),Math.round(dy*H/100));
 c.restore();
}
function inscription(){
 const text=$('message').value;
 $('count').textContent=text.length+' / 180';
 backDesign(back,front,pigment(0),pigment(1),text,$('name').value);
}
function render(){
 if(!ready)return;
 if(drawing)cancelAnimationFrame(drawing);drawing=0;paint();if(reverse)inscription();
}
function setShift(x,y){
 dx=limit(x);dy=limit(y);
 const f=n=>String(n).replace('.',',').replace('-','−');
 $('shift').value=String(dx);
 $('amount').textContent=dy?'X '+f(dx)+' · Y '+f(dy)+(english?' mm':' мм'):f(dx)+(english?' mm':' мм');
 $('shift').setAttribute('aria-valuetext',f(dx)+(english?' mm':' мм'));
 if(!drawing)drawing=requestAnimationFrame(render);
}
$('shift').oninput=e=>setShift(Number(e.target.value),dy);
$('reset').onclick=()=>{setShift(0,0);status(say('Слои совмещены','Inks aligned'))};
let drag=null;
front.onpointerdown=e=>{
 if(e.button!==0||!shown[1]||reverse||drag)return;
 front.setPointerCapture(e.pointerId);
 const rect=front.getBoundingClientRect();
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,dx,dy,mm:150/rect.width};
};
front.onpointermove=e=>{
 if(!drag||e.pointerId!==drag.id)return;
 setShift(drag.dx+(e.clientX-drag.x)*drag.mm,drag.dy+(e.clientY-drag.y)*drag.mm);
};
front.onpointerup=front.onpointercancel=front.onlostpointercapture=()=>{drag=null};
front.onkeydown=e=>{
 const step=e.shiftKey?1:.1;
 const movement={ArrowUp:[0,-step],ArrowDown:[0,step],ArrowLeft:[-step,0],ArrowRight:[step,0],Home:[-dx,-dy]}[e.key];
 if(movement&&shown[1]){
    e.preventDefault();setShift(dx+movement[0],dy+movement[1]);status($('amount').textContent);
 }
};
function turn(){
 reverse=!reverse;
 if(reverse){render();back.hidden=false}
 $('leaf').classList.toggle('back',reverse);
 front.tabIndex=reverse?-1:0;front.setAttribute('aria-hidden',String(reverse));
 back.setAttribute('aria-hidden',String(!reverse));
 $('inks').hidden=reverse;$('writing').hidden=!reverse;
 $('go').querySelector('span').textContent=reverse?say('К выбору красок','Choose inks'):say('Подписать открытку','Write a message');
 $('flip').querySelector('span').textContent=reverse?say('На лицевую сторону','Front side'):say('Перевернуть','Flip over');
 status(reverse?say('Оборот открытки','Postcard back'):say('Лицевая сторона','Postcard front'));
}
$('flip').onclick=turn;
$('go').onclick=()=>{
 turn();if(reverse)$('message').focus({preventScroll:true});
 if(matchMedia('(max-width:960px)').matches)$('leaf').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
};
$('message').oninput=e=>{
 const t=e.target;
 if(t.value.split('\n').length>9){
   t.value=t.value.split('\n').slice(0,9).join('\n')+' '+t.value.split('\n').slice(9).join(' ');
   $('writeHint').textContent=say('На открытке помещается до девяти абзацев. Остальные строки соединены пробелом.','Up to nine paragraphs fit on the postcard. Extra lines are joined.');
 }else $('writeHint').textContent=say('Подпись останется в этом окне и в файле, который ты сохранишь.','Your message stays here and in the file you save.');
 inscription();
};
$('name').oninput=inscription;
$('how').onclick=()=>$('about').showModal();
$('save').onclick=()=>{
 render();inscription();$('notice').textContent='';$('files').showModal();
};
all('.close',b=>b.onclick=()=>b.closest('dialog').close());
all('dialog',d=>d.addEventListener('click',e=>{
  const r=d.getBoundingClientRect();
  if(e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close();
}));
async function download(kind){
 $('pdf').disabled=$('png').disabled=true;
 $('notice').textContent=say('Подготовка файла…','Preparing file…');
 try{
   render();inscription();
   const out=kind==='pdf'?await makePDF(front,back):await fileFromCanvas(front);
   deliver(out,'almaty-sdvig.'+kind);
   $('notice').textContent=say('Файл готов.','File ready.');
 }catch(error){
   $('notice').textContent=say('Не удалось создать файл. Открой страницу в браузере и попробуй ещё раз.','Could not create the file. Open this page in a browser and try again.');
   console.error(error);
 }finally{$('pdf').disabled=$('png').disabled=false}
}
$('pdf').onclick=()=>download('pdf');$('png').onclick=()=>download('png');
async function setup(){
 $('save').disabled=$('go').disabled=$('flip').disabled=true;
 [0,1].forEach(installPalette);updateTools();
 try{
   const image=$('original');
   await image.decode();
   splitArtwork(image);ready=true;render();
   $('loading').hidden=true;
   $('save').disabled=$('go').disabled=$('flip').disabled=false;
   await Promise.all([document.fonts.load('510 45px "Caveat Variable"',say('Привет Алматы','Hello Almaty')),document.fonts.ready]);
   if(reverse)inscription();
 }catch(err){
   if(!ready)$('loading').textContent=say('Рисунок не загрузился. Обнови страницу.','The artwork did not load. Refresh the page.');
   console.error(err);
 }
}
setup();
