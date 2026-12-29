'use strict';
const byId=id=>document.getElementById(id);
const player=byId('player');
player.onclick=()=>{
 const small=player.classList.toggle('small');
 const label=small?'развернуть':'свернуть';
 byId('hint').textContent='Нажми на плеер, чтобы '+label;
 player.setAttribute('aria-label',(small?'Развернуть':'Свернуть')+' демонстрационный плеер');
};
function choose(pro){
 const name=pro?'pro':'free';
 player.querySelector('.full').src=name+'.png';
 player.querySelector('.full').alt='Развёрнутый Pulse Island '+(pro?'Pro':'Free')+' с обложкой и кнопками управления';
 player.querySelector('.mini').src=name+'-mini.png';
 byId('lite').setAttribute('aria-pressed',!pro);
 byId('full').setAttribute('aria-pressed',pro);
}
byId('lite').onclick=()=>choose(false);
byId('full').onclick=()=>choose(true);
const captions=['Настрой прозрачность, блик и цвета своей темы. Скриншот предыдущей версии.','Выбери показатели под островом. В 1.2.5 добавлен Pulse Game; скриншот предыдущей версии.','Запусти таймер и секундомер независимо друг от друга. Скриншот предыдущей версии.','События таймера и подключённых наушников.','Пример старого экрана обновлений: подключать канал больше не требуется.'];
const options=document.querySelectorAll('[data-page]');
for(const button of options)button.onclick=()=>{
 for(const b of options)b.setAttribute('aria-pressed',b===button);
 byId('screen').src='page'+button.dataset.page+'.png';
 byId('screen').alt=button.textContent.slice(3,-1).trim()+' в Pulse Island Pro';
 byId('caption').textContent=captions[button.dataset.page];
};
const modal=byId('modal');
byId('zoom').onclick=()=>{modal.querySelector('img').src=byId('screen').src;modal.showModal()};
byId('close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal)modal.close()};
const cv=byId('wave'),ctx=cv.getContext('2d');
function render(){
 const w=cv.clientWidth,h=cv.clientHeight,dpr=Math.min(devicePixelRatio||1,2);
 cv.width=w*dpr;cv.height=h*dpr;ctx.scale(dpr,dpr);
 const g=ctx.createLinearGradient(0,0,w,0);
 ['#7153e9','#52a4fc','#4effea','#74c1ff','#ad7bff','#d886ff','#7251fe'].forEach((col,i)=>g.addColorStop(i/6,col));
 function glow(x,y,r,clr){
  const spot=ctx.createRadialGradient(x*w,y*h,0,x*w,y*h,r);
  spot.addColorStop(0,clr);spot.addColorStop(1,'transparent');
  ctx.fillStyle=spot;ctx.fillRect(0,0,w,h);
 }
 glow(.29,.49,h*.51,'#00cbf531');glow(.73,.49,h*.5,'#8634ed45');
 let seed=275;
 const rnd=()=>{seed=seed*16807%2147483647;return seed/2147483647};
 ctx.globalCompositeOperation='lighter';
 for(let i=0;i<420;i++){
  const x=rnd()*w,y=rnd()*h,r=rnd()**5*1.25+.32;
  ctx.globalAlpha=rnd()*.65*Math.sin(Math.PI*y/h);ctx.fillStyle=i%3?'#8ebdf5':'#b8fee9';ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
 }
 function trace(family,t){
  ctx.beginPath();
  for(let px=-2;px<=w+3;px+=3){
   const x=px/w,s=Math.sin,x2=x*2-1;
   const y=family===0?.52+.156*s(x*12.3+3.46+t*1.58)+.078*s(x*18+1.6+t*.47)+.14*t:
    .51+.175*s(10.3*x+.56-t*1.57)+.105*s(16*x+.9+t*.52)-.135*t;
   ctx.lineTo(px,(.51+(y-.51)*Math.min(1,Math.abs(x2)*1.65+.38))*h);
  }
  ctx.strokeStyle=g;ctx.stroke();
 }
 for(let layer=0;layer<2;layer++){
  ctx.save();
  ctx.filter='blur(12px)';ctx.lineWidth=16;ctx.globalAlpha=.16;trace(layer,.04);
  ctx.filter='blur(3px)';ctx.lineWidth=4;ctx.globalAlpha=.24;trace(layer,.04);
  ctx.restore();
  for(let i=-34;i<=48;i++){
   const t=Math.sign(i)*Math.pow(Math.abs(i)/50,1.55);
   ctx.lineWidth=i===0?1.7:.72;ctx.globalAlpha=i===0?.58:.023+.25*Math.pow(1-Math.abs(t),3.7);
   trace(layer,t);
  }
 }
}
let resize;
window.addEventListener('resize',()=>{cancelAnimationFrame(resize);resize=requestAnimationFrame(render)});
render();

function openHelp(){
 if(location.hash==='#minecraft'||location.hash==='#updates'){
  const el=byId(location.hash.slice(1));el.open=true;el.scrollIntoView({block:'center'});
 }
}
window.addEventListener('hashchange',openHelp);openHelp();
