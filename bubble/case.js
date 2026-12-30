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
window.addEventListener('beforeprint',()=>{if(theater.open)theater.close();switchPreview('chat')});
if(location.hash==='#prototype')openDemo('chat');

/* Three entry points into the same year-in-review prototype. */
const shelf=one('.annual-show'), records=[...shelf.children], storyBlock=one('#year');
const extracts=[
 ['他分享了一次，<br>我听了 <em>127</em> 遍。','6 月 18 日 20:16，YU 发来一张月亮的照片。一分钟后，他分享了《Blue Hour Letters》。从这张唱片，能回到那天的聊天。','年度单曲'],
 ['他分享了 <em>32</em> 首，<br>我还差 <em>5</em> 首没听。','我已经听过其中 27 首。翻开共同歌单，能看到每首歌分享的日期，也可以筛出错过的那 5 首。','共同歌单'],
 ['夜里九点以后，<br>我听了 <em>269</em> 遍。','这是所有分享曲目在深夜时段的播放总数。切换到清晨、白天或傍晚，还能看到不同时段里我最常听的歌。','听歌时刻']
];
let currentTrack=0;
const motion=matchMedia('(prefers-reduced-motion:no-preference)');
function changeRecord(index,animate=true){
 currentTrack=(index+records.length)%records.length;
 storyBlock.dataset.track=currentTrack;
 const [heading,desc]=extracts[currentTrack];
 one('.track-copy h3').innerHTML=heading;
 one('.track-copy p').textContent=desc;
 one('.track-count').textContent='0'+(currentTrack+1)+' / 03';
 records.forEach((tile,i)=>{
  const offset=(i-currentTrack+4)%3-1;
  tile.dataset.slot=offset;
  const btn=tile.querySelector('button');
  btn.setAttribute('aria-label',(offset?'切换到':'打开原型，体验')+extracts[i][2]);
  btn.tabIndex=offset?-1:0;
 });
 if(animate&&motion.matches)one('.track-copy').animate([{opacity:.45,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:320});
}
changeRecord(0,false);
many('[data-step]').forEach(b=>b.addEventListener('click',()=>changeRecord(currentTrack+Number(b.dataset.step))));
storyBlock.addEventListener('keydown',e=>{
 if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
 e.preventDefault();changeRecord(currentTrack+(e.key==='ArrowLeft'?-1:1));
 if(shelf.contains(document.activeElement))shelf.querySelector('[data-slot="0"] button').focus({preventScroll:true});
});
let startPoint=null,skipClickUntil=0;
shelf.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button!==0)return;
 startPoint=[e.clientX,e.clientY,e.pointerId];e.target.closest('button')?.setPointerCapture(e.pointerId)
});
shelf.addEventListener('dragstart',e=>e.preventDefault());
shelf.addEventListener('pointercancel',()=>startPoint=null);
shelf.addEventListener('pointerup',e=>{
 if(!startPoint||startPoint[2]!==e.pointerId)return;
 const dx=e.clientX-startPoint[0],dy=e.clientY-startPoint[1];startPoint=null;
 if(Math.abs(dx)>36&&Math.abs(dx)>Math.abs(dy)*1.4){
   skipClickUntil=performance.now()+400;changeRecord(currentTrack+(dx<0?1:-1))
 }
});
shelf.addEventListener('click',e=>{
 const card=e.target.closest('[data-slot]');if(!card)return;
 if(e.detail>0&&performance.now()<skipClickUntil){e.stopPropagation();return}
 if(card.dataset.slot!=='0'){e.stopPropagation();changeRecord(records.indexOf(card))}
},true);
const hero=one('.hero'),art=one('.feature');
let targetX=0,targetY=0,atX=0,atY=0,pending=false;
function glide(){
 atX+=(targetX-atX)*.15;atY+=(targetY-atY)*.15;
 art.style.setProperty('--px',atX.toFixed(2)+'px');
 art.style.setProperty('--py',atY.toFixed(2)+'px');
 pending=Math.abs(atX-targetX)+Math.abs(atY-targetY)>.035;
 if(pending)requestAnimationFrame(glide)
}
function moveArt(x,y){targetX=x;targetY=y;if(!pending){pending=true;requestAnimationFrame(glide)}}
hero.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||!motion.matches||innerWidth<=800||theater.open)return;
 moveArt((e.clientX/innerWidth-.5)*21,(e.clientY/innerHeight-.5)*16)
},{passive:true});
hero.addEventListener('pointerleave',()=>moveArt(0,0));
if('IntersectionObserver' in window&&motion.matches){
 const enter=new IntersectionObserver(changes=>{
  for(const {target,isIntersecting} of changes)if(isIntersecting){
   enter.unobserve(target);
   target.animate([{opacity:.2,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:540,easing:'cubic-bezier(.2,.65,.3,1)'});
  }
 },{rootMargin:'0px 0px -7% 0px'});
 many('.personal p,.chat .explain,.studio,.day-lab,.day-rules,.measure-copy,.data-paper,.poster-scene,.share-copy,.plan-row').forEach(el=>enter.observe(el));
}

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
