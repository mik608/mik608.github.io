'use strict';
const one=s=>document.querySelector(s);
const many=s=>[...document.querySelectorAll(s)];
const mast=one('.mast'), menu=one('.menu'), theater=one('#theater'), play=one('#prototype');
const anchors=many('nav a');
function highlight(){
 mast.style.setProperty('--progress',String(Math.min(1,Math.max(0,scrollY/Math.max(document.documentElement.scrollHeight-innerHeight,1)))));
 mast.classList.toggle('stuck',scrollY>36);
 let active=anchors.filter(a=>one(a.hash).getBoundingClientRect().top<innerHeight*.36).at(-1);
 anchors.forEach(a=>a.classList.toggle('current',a===active))
}
function menuState(on){
 mast.classList.toggle('open',on);
 menu.setAttribute('aria-expanded',on);
 menu.setAttribute('aria-label',on?'收起目录':'打开目录');
}
menu.addEventListener('click',()=>menuState(!mast.classList.contains('open')));
document.addEventListener('click',e=>{if(!e.target.closest('.menu'))menuState(false)});
window.addEventListener('scroll',highlight,{passive:true});highlight();
const slide=one('#overlap');
function redraw(){
 let n=Number(slide.value);
 one('#dup').textContent=n;
 one('#result').textContent=502-n;
 one('#dayread').textContent=n+' 天';
 one('#mergePreview').textContent=n?'两端重合 '+n+' 天，确认后从 12 天接到 '+(502-n)+' 天。':'两段订阅刚好接上，确认后从 12 天接到 502 天。';
 slide.setAttribute('aria-valuetext','重合'+n+'天，继承后共'+(502-n)+'天');
}
slide.addEventListener('input',redraw);
one('#restore').onclick=()=>{slide.value=4;redraw()};redraw();
const times=['清晨 · 05:00–10:59','白天 · 11:00–16:59','傍晚 · 17:00–20:59','深夜 · 21:00–04:59'];
many('.counts button').forEach(b=>b.onclick=()=>{
 many('.counts button').forEach(x=>x.setAttribute('aria-pressed',x===b));
 let count=Number(b.querySelector('b').textContent);
 one('#hourName').textContent=times[+b.dataset.hour];
 one('#hourText').textContent=count+' 遍，占 '+(100*count/127).toFixed(1)+'%';
});
const pictures={chat:'聊天与语境翻译',voice:'连续朗读设置',list:'独立消息列表'};
const preview=one('.demo-display'), launch=one('.scene-btn');
function switchPreview(scene){
 many('.pick').forEach(t=>{let on=t.dataset.scene===scene;t.classList.toggle('active',on);t.setAttribute('aria-pressed',on)});
 const img=preview.querySelector('img');
 let src=one('#offline').dataset[scene];
 img.src=src||('images/'+scene+'.webp');img.alt=pictures[scene];
 preview.dataset.go=launch.dataset.go=scene;preview.setAttribute('aria-label','体验'+pictures[scene]);
 launch.lastChild.textContent={chat:'试用聊天',voice:'试用朗读',list:'体验消息列表'}[scene];
}
many('.pick').forEach(t=>t.onclick=()=>{switchPreview(t.dataset.scene);if(matchMedia('(max-width:800px)').matches)openDemo(t.dataset.scene)});
let selected='chat',loaded=false;
const inline=one('#offline').content.textContent.trim();
function showScene(){
 play.contentWindow?.postMessage({channel:'bubble500',scene:selected,overlap:Number(slide.value)},'*');
}
function openDemo(scene){
 selected=scene;
 const selection={album:'year',clock:'year',end:'year',list:'chat'}[scene]||scene;
 many('.dock-tabs button').forEach(b=>{b.classList.toggle('selected',b.dataset.go===selection);b.setAttribute('aria-pressed',b.dataset.go===selection)});
 if(!theater.open)theater.showModal();
 if(!loaded){
    loaded=true;
    play.onload=showScene;
    if(inline)play.srcdoc=new TextDecoder().decode(Uint8Array.from(atob(inline),c=>c.charCodeAt(0)));
    else play.src='prototype/index.html';
 }else showScene()
}
many('[data-go]').forEach(b=>b.addEventListener('click',()=>openDemo(b.dataset.go)));
one('#exit').onclick=()=>theater.close();
theater.addEventListener('click',e=>{if(e.target.matches('#theater,.dock'))theater.close()});
theater.addEventListener('close',()=>{selected='chat';showScene()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!theater.open)menuState(false)});
window.addEventListener('beforeprint',()=>{if(theater.open)theater.close();switchPreview('chat');setPane('chat')});
if(location.hash==='#prototype')openDemo('chat');


const mainPreview=one('.main-demo');
function setPane(scene){
 many('[data-pane]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.pane===scene));
 many('[data-screen]').forEach(img=>img.hidden=img.dataset.screen!==scene);
 const active=mainPreview.querySelector('img:not([hidden])');
 mainPreview.dataset.view=scene;
 mainPreview.dataset.go=scene;
 one('.start-demo').dataset.go=scene;
 mainPreview.setAttribute('aria-label','打开'+active.alt+'原型');
 if(motion.matches)active.animate([{opacity:.34},{opacity:1}],{duration:210});
}
const motion=matchMedia('(prefers-reduced-motion:no-preference)');
many('[data-pane]').forEach(b=>b.addEventListener('click',()=>setPane(b.dataset.pane)));
const carousel=one('.annual-show'), panels=[...carousel.children];
function pageIndex(){return Math.min(panels.length-1,Math.max(0,Math.round(carousel.scrollLeft/carousel.clientWidth)))}
function toPage(step){
 const index=(pageIndex()+step+panels.length)%panels.length;
 carousel.scrollTo({left:carousel.clientWidth*index,behavior:motion.matches?'smooth':'instant'});
}
carousel.addEventListener('scroll',()=>{one('.track-count').textContent=(pageIndex()+1)+' / '+panels.length},{passive:true});
many('[data-step]').forEach(b=>b.addEventListener('click',()=>toPage(+b.dataset.step)));
one('#year').addEventListener('keydown',e=>{
 if(!matchMedia('(max-width:800px)').matches||!['ArrowRight','ArrowLeft'].includes(e.key))return;
 e.preventDefault();toPage(e.key==='ArrowRight'?1:-1);
});
// Keep the full measurement plan available to print and keyboard users.
const rows=many('.plan-row:not(.top)');
rows.forEach((row,i)=>{
 const title=row.firstElementChild;
 const header=document.createElement('button');
 header.type='button';header.className='plan-trigger';
 const n=document.createElement('i');
 n.setAttribute('aria-hidden','true');n.textContent='0'+(i+1);
 header.append(n,...title.childNodes);
 const content=document.createElement('div');
 content.className='criteria';content.id='criteria-'+i;
 content.append(...row.querySelectorAll('p'));
 title.replaceWith(header);row.append(content);
 header.setAttribute('aria-controls',content.id);
 header.setAttribute('aria-expanded',String(i===0));
 header.addEventListener('click',()=>{
  const opening=header.getAttribute('aria-expanded')==='false';
  header.setAttribute('aria-expanded',String(opening));
  if(opening&&motion.matches)content.animate([{opacity:.2,transform:'translateY(-5px)'},{opacity:1,transform:'none'}],{duration:270});
 })
});
one('.plan').classList.add('enhanced');
