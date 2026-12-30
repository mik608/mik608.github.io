'use strict';
const $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)];
const glyph = {
 back:'<path d="m15.5 4-8 8 8 8"/>', right:'<path d="m9 6 6 6-6 6"/>',
 close:'<path d="m5 5 14 14M19 5 5 19"/>',
 info:'<circle cx="12" cy="12" r="9.5"/><path d="M12 11v6m0-10v.4"/>',
 check:'<path d="m5 12 5 5L20 6"/>',
 headphones:'<path d="M3 15v-3a9 9 0 0 1 18 0v3"/><rect x="3" y="12" width="5" height="9" rx="2.3"/><rect x="16" y="12" width="5" height="9" rx="2.3"/>',
 menu:'<path d="M3 5.3h18M3 12h18M3 18.7h18"/>',
 heart:'<path d="M12 21S2 15.5 2 8.6a5.2 5.2 0 0 1 10-2.3 5.2 5.2 0 0 1 10 2.3C22 15.5 12 21 12 21Z"/>',
 plus:'<path d="M12 4v16M4 12h16"/>',
 smile:'<circle cx="12" cy="12" r="9.4"/><path d="M8.5 14.5Q12 19 15.5 14.5M9 9.5v.3M15 9.5v.3"/>',
 send:'<path d="M5 11.5 12 4l7 7.5M12 5v15" stroke-width="2.4"/>',
 play:'<path d="M6.8 4.8q0-1.2 1.2-.5l12 7q1.1.7 0 1.4l-12 7q-1.2.6-1.2-.6Z" fill="currentColor" stroke="none"/>',
 pause:'<path d="M8 5v14M16 5v14" stroke-width="4"/>',
 translation:'<path d="M2 6h12M8 3v3M5 9c1.4 2.8 3.1 4.5 5.5 6M12 6c-.6 4.2-4.3 8.8-9.5 11.2M12 21l5-12 5 12m-8-4h6"/>',
 star:'<path d="M9.8 4c1.3 6.2 2 7.2 8.1 8.8-6.1 1.3-6.9 2.6-8.1 8.7C8.5 15.4 7.1 14 1.5 12.8 7 11.4 8.5 10 9.8 4Z"/><path d="M19 1.5v6M16 4.5h6"/>',
 bookmark:'<path d="M5 4q0-1.5 2-1.5h10q2 0 2 1.5v17l-7-5-7 5Z"/>',
 search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
 photo:'<rect x="2" y="3" width="20" height="18" rx="3"/><circle cx="8" cy="9" r="2"/><path d="m2 18 5-4 4 3 5-6 6 6"/>',
 settings:'<path d="M3 6h5m4 0h9M3 18h10m4 0h4M3 12h12m4 0h2"/><circle cx="10" cy="6" r="2"/><circle cx="17" cy="12" r="2"/><circle cx="15" cy="18" r="2"/>',
 expand:'<path d="M4 9V4h5M15 4h5v5m0 6v5h-5M9 20H4v-5"/>',
 download:'<path d="M12 3v12M7 10l5 5 5-5M4 16v5h16v-5"/>',
 undo:'<path d="M3 4v6h6M3 10a9 9 0 1 1 1 7"/>',
 mail:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>',
 moon:'<path d="M21.5 14.7A10 10 0 0 1 9.3 2.5a9.9 9.9 0 1 0 12.2 12.2Z"/>',
 chat:'<path d="M3 17a9 9 0 1 1 5 4l-6 .9Z"/>'
};
const ic = (name,size=22) => '<svg aria-hidden="true" viewBox="0 0 24 24" width="'+size+'" height="'+size+'" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+glyph[name]+'</svg>';
const btn = (act,name,label,cls='',size=23) => '<button type="button" class="ib '+ cls +'" data-act="'+act+'" title="'+ label +'" aria-label="'+ label +'">'+ic(name,size)+'</button>';
const safe = s => String(s).replace(/[&<>"']/g,a=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[a]));
const screenEl=$('#screen'), view=$('#view'), overlay=$('#overlay'), story=$('#recap');
const badge='<svg viewBox="0 0 20 20" class="verified" aria-label="已认证"><path fill="#5396ff" d="M7 2Q10-1 13 2Q17 1.5 18 6Q22 10 18 14Q17 18.5 13 18Q10 21 7 18Q3 18.5 2 14Q-2 10 2 6Q3 1.5 7 2"/><path d="m5.8 10 3 3 5.4-6" stroke="white" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/></svg>';
const avatar='<img class="avatar" alt="YU 头像" src="media/avatar.webp">';
const userName='YU '+badge;
const messages=[
 {ko:'오늘 바다 보러 왔어 🌊',zh:'今天来看海啦 🌊',fresh:'今天跑来看海了 🌊',time:'17:26'},
 {photo:'media/yu.webp',title:'海边的日落',time:'17:27'},
 {mine:true,text:'哇，今天的晚霞好好看！',time:'17:28'},
 {ko:'파도 소리도 들려줄게 ㅎㅎ',zh:'也让你听听海浪的声音 ㅎㅎ',fresh:'给你听听这边的海浪声，嘿嘿',time:'17:29'},
 {wave:true,title:'海边的声音',time:'17:29'}
];
const key='bubble-yu-v1';
const prefs={translation:true,days:true,language:'zh',changes:[],stars:[],replies:[],joined:true,banner:true};
try{Object.assign(prefs,JSON.parse(localStorage.getItem(key)||'{}'))}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify(prefs))}catch{}}
let current='chat',draft='',page=-1,actionSheet='',toastID,priorFocus,held=false,holding;
const timeline=()=>messages.concat(prefs.replies);
let overlapDays=4;
const mergedDays=()=>490+12-overlapDays;
const hDays=()=>prefs.joined?mergedDays():12;
function sinceDate(){
 const start=new Date(Date.UTC(2026,11,24-(hDays()-1)));
 return start.getUTCFullYear()+' 年 '+(start.getUTCMonth()+1)+' 月 '+start.getUTCDate()+' 日';
}
const showTitle=m=>m.text||m.zh||m.title||'图片';
function toast(msg){let t=$('#toast');clearTimeout(toastID);t.textContent=msg;t.classList.add('on');toastID=setTimeout(()=>t.classList.remove('on'),2350)}
function resizeDevice(){
 let small=matchMedia('(max-width: 620px)').matches;
 let height=window.visualViewport?.height||innerHeight;
 let scale=small?1:Math.min((innerHeight-42)/864,(innerWidth-54)/419,1.12);
 document.documentElement.style.setProperty('--zoom',scale);
 document.documentElement.style.setProperty('--vh',height+'px');
 document.documentElement.style.setProperty('--pan',small?(visualViewport?.offsetTop||0)+'px':'0px');
 if(small&&document.activeElement?.id==='compose')scrollEnd();
}
window.addEventListener('resize',resizeDevice);
window.visualViewport?.addEventListener('resize',resizeDevice);
window.visualViewport?.addEventListener('scroll',resizeDevice);
function scrollEnd(){requestAnimationFrame(()=>{let s=$('.thread');if(s)s.scrollTop=s.scrollHeight;})}
const sparkle='<span class="glint"><svg viewBox="0 0 42 42"><defs><linearGradient id="shine" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#9ae1ff"/><stop offset=".46" stop-color="#518bff"/><stop offset="1" stop-color="#7b73ff"/></linearGradient></defs><path fill="url(#shine)" d="M17 5Q19 3 20 6Q22 17 32 19Q36 20 32 22Q22 24 20 35Q18 39 17 35Q15 24 4 22Q1 20 4 19Q15 16 17 5"/><path fill="#80b8ff" d="M32 0q1 7 7 8-6 1-7 8-1-7-7-8 6-1 7-8"/><path fill="#fff" d="M34 27q1 5 6 6-5 1-6 6-1-5-6-6 5-1 6-6"/></svg></span>';
function yearBanner(){return '<button class="banner" data-act="year">'+sparkle+'<span>2026 · 我们的年度回忆</span><b>查看</b></button>'}
function waveDisplay(){
 return '<span class="wave"><b class="mini-play">'+ic('play',17)+'</b><span class="bars">'+[6,10,16,9,19,26,13,8,15,22,15,9,5,16,12,18,26,18,12,7,13,21,14,9,18,13,8,13,6].map((h,i)=>'<i style="height:'+h+'px;--i:'+i+'"></i>').join('')+'</span><span class="seconds">12″</span></span>'
}
function messageHTML(m,i){
 let star=prefs.stars.includes(i)?'<span class="inmark">'+ic('bookmark',12)+'</span>':'';
 let content,action;
 if(m.photo){action='photo-'+i;content='<img draggable="false" alt="'+safe(m.title)+'" src="'+m.photo+'">'}
 else if(m.wave){action='sea';content=waveDisplay()}
 else if(m.mine){action='msg-'+i;content=safe(m.text)}
 else{action='msg-'+i;content='<span lang="ko">'+m.ko+'</span>'+(prefs.translation?'<span class="translation">'+(prefs.changes.includes(i)?m.fresh:m.zh)+'</span>':'')}
 return '<div class="message '+(m.mine?'mine':'')+'" id="msg'+i+'"><button class="balloon '+(m.photo?'pic':m.wave?'record':'')+'" data-act="'+action+'" data-msg="'+i+'" '+(m.wave?'aria-label="播放海浪声，12 秒"':'')+'>'+content+'</button>'+
 (m.ko?'<button class="trans-ctrl" data-act="tr-'+i+'" aria-label="翻译选项">'+ic('translation',17)+'</button>':'')+
 '<small class="time">'+star+m.time+'</small></div>'
}
function group(i,j){
 return '<div class="group"><button class="face" data-act="profile">'+avatar+'</button><div class="group-body"><button class="sender" data-act="profile">'+userName+'</button>'+messageHTML(messages[i],i)+messageHTML(messages[j],j)+'</div></div>'
}
function render(v=current,keep=false){
 let old=$('.thread')?.scrollTop||0; current=v;
 if(v==='list'){
  let last=timeline().at(-1);
  view.innerHTML='<header class="listtop"><div class="wordmark"><img src="media/bubble.png" alt="">bubble</div>'+btn('search','search','搜索聊天')+btn('settings','settings','聊天设置')+'</header><section class="list-area"><h1>消息</h1>'+yearBanner()+
   '<button class="listitem" data-act="chat">'+avatar+'<div><strong>'+userName+'</strong><p>'+safe(last.wave?'[语音] 12 秒':showTitle(last))+'</p></div><time>'+last.time+'</time></button><button class="sub-row" data-act="stars">'+ic('bookmark',21)+'我的收藏<span>'+prefs.stars.length+'</span>'+ic('right',17)+'</button></section><div class="listfooter"><button data-act="help">'+ic('info',16)+' 原型说明</button></div>';return
 }
 view.innerHTML='<header class="roomnav">'+btn('list','back','返回消息列表','back',25)+
 '<button class="chat-title" data-act="profile"><strong>YU</strong>'+(prefs.days?'<span class="counter">'+ic('heart',13)+hDays()+'</span>':'')+'</button>'+
 btn('narrate','headphones','一键朗读','readButton')+btn('menu','menu','聊天菜单')+'</header>'+
 (prefs.banner?'<div class="invite">'+yearBanner()+'</div>':'')+
 '<section class="thread" aria-label="与 YU 的聊天记录"><div class="thread-inner"><time class="date">12月24日 星期四</time>'+group(0,1)+messageHTML(messages[2],2)+group(3,4)+prefs.replies.map((m,i)=>messageHTML(m,i+5)).join('')+'</div></section>'+
 '<div id="player" hidden></div><footer class="composer">'+btn('extras','plus','更多操作','more',26)+'<div class="field"><textarea id="compose" rows="1" maxlength="500" aria-label="给 YU 的消息" placeholder="给 YU 发消息…">'+safe(draft)+'</textarea>'+btn('emoji','smile','表情','',22)+'</div>'+btn('send','send','发送消息','send',22)+'</footer><div id="keyboard" hidden></div>';
 if(keep)$('.thread').scrollTop=old;
 else if(prefs.replies.length)scrollEnd();
 syncField();syncAudio();
}
function syncField(){let e=$('#compose');if(!e)return;e.style.height='auto';e.style.height=Math.min(96,e.scrollHeight)+'px';$('.send').classList.toggle('ready',!!e.value.trim())}
function send(){
 let s=draft.trim();if(!s){$('#compose').focus();return}
 let m={mine:true,text:s,time:'17:'+String(30+Math.min(29,prefs.replies.length))};
 prefs.replies.push(m);save();draft='';$('#compose').value='';syncField();
 $('.thread-inner').insertAdjacentHTML('beforeend',messageHTML(m,prefs.replies.length+4));
 $('#keyboard').hidden=true;scrollEnd();
 if(prefs.replies.length===1) toast('已添加至本机演示对话');
}
function editText(x){
 const input=$('#compose'); let a=input.selectionStart,b=input.selectionEnd;
 input.setRangeText(x,a,b,'end');if(input.value.length>500)input.value=input.value.slice(0,500);draft=input.value;syncField()
}
function inputMenu(k){
 let keyb=$('#keyboard');if(!keyb.hidden && keyb.dataset.mode===k){keyb.hidden=true;return}
 keyb.dataset.mode=k;keyb.hidden=false;
 keyb.innerHTML=k==='emoji'?'<div class="emoji-grid">'+['🫧','🩵','🌊','🌙','🥰','✨','🤍','🥹','🫶','☀️','🎧','🐱','🌷','🍀','💌','😊','🫠','💪','🤭','🎄','👏','🫂','😴','💙'].map(x=>'<button data-act="insert-'+x+'">'+x+'</button>').join('')+'</div>':'<div class="extra">'+[['year','star','年度回忆'],['stars','bookmark','我的收藏'],['voice','headphones','朗读设置'],['search','search','搜索消息']].map(([a,b,c])=>'<button data-act="'+a+'">'+ic(b,24)+c+'</button>').join('')+'</div>';
 scrollEnd()
}

function row(act,name,label,tail='',cls=''){
 return '<button data-act="'+act+'" class="item '+cls+'">'+(name?ic(name,20):'')+'<span>'+label+'</span>'+(tail||ic('right',17))+'</button>'
}
const toggle=on=>'<span class="switch '+(on?'active':'')+'"></span>';
function panel(title,html,cls=''){
 if(overlay.hidden)priorFocus=document.activeElement;
 overlay.hidden=false;overlay.className=cls;
 overlay.innerHTML='<section class="sheet" role="dialog" aria-modal="true" aria-label="'+safe(title)+'"><div class="grip"></div><header><strong>'+title+'</strong>'+btn('dismiss','close','关闭','round',18)+'</header><div class="sheet-body">'+html+'</div></section>';
 $('#view').inert=true;story.inert=true;
 $('.sheet header button').focus({preventScroll:true});
}
function hidePanel(){
 if(overlay.hidden)return;
 overlay.hidden=true;overlay.innerHTML='';overlay.className='';actionSheet='';story.inert=false;
 view.inert=!story.hidden;
 if(priorFocus?.isConnected)priorFocus.focus({preventScroll:true})
}
function starsList(q='',only=true){
 return timeline().map((m,i)=>({m,i})).reverse().filter(({m,i})=>only?prefs.stars.includes(i):[showTitle(m),m.ko,m.fresh].filter(Boolean).join(' ').toLowerCase().includes(q.trim().toLowerCase())).map(({m,i})=>'<button class="result" data-act="jump-'+i+'"><div><small>'+(m.mine?'我':'YU')+' · '+m.time+'</small><div>'+safe(showTitle(m))+'</div></div>'+(m.photo?'<img src="'+m.photo+'" alt="">':ic('right',16))+'</button>').join('')||'<p class="empty">'+(only?'还没有收藏。点击文字或长按照片、语音，就可以收藏喜欢的片段。':'没有找到相关消息')+'</p>'
}
function showPanel(a,n){
 let m=timeline()[n],starred=prefs.stars.includes(n);
 let fav=row('fav-'+n,'bookmark',starred?'取消收藏':'收藏消息',null,starred?'chosen':'');
 actionSheet=a;
 switch(a){
 case 'help':
 panel('关于这个原型','<div class="help"><img src="media/bubble.png" class="helpmark" alt=""><h2>和 YU 的第 '+hDays()+' 天</h2><p>从一段海边的对话开始，点耳机听消息，点照片看日落，长按可以收藏。点「年度回忆」，左右滑动翻看这一年。</p><p>YU 是虚构艺人，图片由 AI 生成。聊天、统计和订阅天数均为演示内容，回复只保存在当前浏览器。朗读使用设备语音，海浪声为合成音效。</p><p>个人交互设计练习，与 QQ 音乐、DearU 及艺人无官方关联。</p></div>'+row('reset','undo','重置演示数据'));break;
 case 'reset':
 panel('重置演示数据','<p class="desc">清除本机的回复、收藏和设置，恢复刚打开时的对话。</p><button class="primary" data-act="confirmReset">确认重置</button>');break;
 case 'menu':
 panel('聊天菜单',row('year','star','2026 年度回忆')+row('search','search','搜索消息')+row('stars','bookmark','我的收藏','<small>'+prefs.stars.length+'</small>')+row('voice','headphones','朗读设置')+row('settings','settings','聊天设置')+row('help','info','原型说明'));break;
 case 'settings':
 panel('聊天设置',row('toggle-translation','translation','自动显示中文翻译',toggle(prefs.translation))+row('toggle-days','heart','显示陪伴天数',toggle(prefs.days))+row('toggle-banner','star','聊天顶部显示年度回忆',toggle(prefs.banner))+row('voice','headphones','朗读设置')+row('profile','chat','订阅与天数')+row('help','info','原型说明'));break;
 case 'profile':
 panel('订阅与天数','<div class="profile">'+avatar+'<h2>'+userName+'</h2><strong>一起走过的第 '+hDays()+' 天</strong><p>自 '+sinceDate()+' 起 · 演示订阅</p></div>'+row('merge','heart','跨平台天数继承',prefs.joined?'<small>已体验</small>':'')+row('year','star','2026 年度回忆'));break;
 case 'merge':
 panel('天数继承预览','<div class="calc"><div><span>Lysn</span><b>490 天</b></div><strong>+</strong><div><span>QQ 音乐</span><b>12 天</b></div></div><p class="desc">同一位艺人，'+(overlapDays?'两端订阅重合了 '+overlapDays+' 天。重合日期只算一次，':'两段订阅刚好接上，没有重合日期。')+'继承后是第 <b>'+mergedDays()+'</b> 天。</p><p class="fine">仅模拟天数变化，不会连接账号、转移聊天记录或更改实际订阅。</p><button class="primary" data-act="join">'+(prefs.joined?'查看继承前的效果':'模拟继承 '+mergedDays()+' 天')+'</button>');break;
 case 'voice':
 panel('朗读设置','<p class="desc">使用设备的合成语音，只朗读 YU 的文字消息。两条消息会按顺序播放。</p>'+row('lang-zh','','中文译文',prefs.language==='zh'?ic('check'):'<span></span>')+row('lang-ko','','韩语原文',prefs.language==='ko'?ic('check'):'<span></span>')+'<p class="fine">可用语种和音色取决于当前浏览器与系统。</p><button class="primary" data-act="startRead">从第一条开始朗读</button>');break;
 case 'msg':
 panel('消息选项','<div class="excerpt">'+safe(showTitle(m))+'</div>'+(m.ko?row('tr-'+n,'translation','查看翻译')+row('read-'+n,'headphones','朗读这条消息'):'')+(m.photo?row('photo-'+n,'expand','查看照片'):'')+fav+(m.mine&&n>=5?row('remove-'+n,'close','删除本地消息'):'') );break;
 case 'tr':
 panel('消息翻译','<div class="excerpt" lang="ko">'+m.ko+'</div><p class="fine">直译</p><p class="translated">'+m.zh+'</p><p class="fine">结合上下文 · 示范译文</p><p class="translated">'+m.fresh+'</p><button class="primary" data-act="change-'+n+'">'+(prefs.translation&&prefs.changes.includes(n)?'恢复直译':'使用语境翻译')+'</button>');break;
 case 'stars':panel('我的收藏',starsList());break;
 case 'search':panel('搜索消息','<input id="searchField" class="searchbox" placeholder="搜索中文、韩文或我的回复" aria-label="搜索消息"><section id="results">'+starsList('',false)+'</section>');$('#searchField').focus();break;
 case 'photo':
 panel('海边的日落','<img class="fullphoto" src="media/yu.webp" alt="YU 在落日下回头微笑">'+fav,'photo-view');break;
 }
}
function jump(i){
 hidePanel(); if(current!=='chat')render('chat');
 requestAnimationFrame(()=>{let e=$('#msg'+i);e?.scrollIntoView({block:'center',behavior:'smooth'});e?.classList.add('focus');setTimeout(()=>e?.classList.remove('focus'),1600)})
}
let oceanCtx, surf, seaStart, seaTimer, seaFrame;
function stopSea(){
 clearTimeout(seaTimer);cancelAnimationFrame(seaFrame);
 if(surf){let t=oceanCtx.currentTime;surf.gain.gain.cancelScheduledValues(t);surf.gain.gain.setTargetAtTime(0,t,.04);try{surf.src.stop(t+.22)}catch{} surf=null}
 syncAudio()
}
function syncAudio(){
 $$('.mini-play').forEach(b=>b.innerHTML=ic(surf?'pause':'play',17));
 $$('.record').forEach(b=>b.setAttribute('aria-label',surf?'停止播放':'播放海浪声，12 秒'));
 $$('.sea-control').forEach(b=>b.innerHTML=ic(surf?'pause':'play',23)+(surf?'停止播放':'听听那天的海'));
 if(!surf){$$('.bars i').forEach(e=>e.classList.remove('played'));$$('.seconds').forEach(e=>e.textContent='12″')}
}
function playSea(){
 if(surf){stopSea();return}
 stopRead();
 try{
 let ctx=oceanCtx??=new (window.AudioContext||window.webkitAudioContext)();
 ctx.resume().catch(()=>{stopSea();toast('请先允许浏览器播放声音')});
 const count=ctx.sampleRate*12,buffer=ctx.createBuffer(2,count,ctx.sampleRate);
 for(let ch=0;ch<2;ch++){
  let data=buffer.getChannelData(ch),low=0,mid=0;
  for(let j=0;j<count;j++){
   let t=j/ctx.sampleRate,r=Math.random()*2-1;
   let w=.5+.5*Math.cos(t*1.46+.25*ch-2.2+Math.sin(t*.9)*.31);
   low+=.032*(r-low);mid+=(.07+.22*w)*(r-mid);
   let level=.37+.62*w*w+.04*Math.sin(3.1*t)+.02*Math.sin(8*t);
   data[j]=Math.tanh((low*.99+mid*.28+r*.03*w)*1.6)*level;
  }
 }
 let src=ctx.createBufferSource(),gain=ctx.createGain(),t=ctx.currentTime;
 src.buffer=buffer;src.connect(gain);gain.connect(ctx.destination);gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(.94,t+.4);gain.gain.setValueAtTime(.94,t+10.6);gain.gain.linearRampToValueAtTime(0,t+12);
 surf={src,gain};src.start();seaStart=t;syncAudio();
 function tick(){
  if(!surf)return;
  let d=ctx.currentTime-seaStart;
  $$('.seconds').forEach(e=>e.textContent=Math.ceil(Math.max(0,12-d))+'″');
  $$('.bars').forEach(bar=>[...bar.children].forEach((x,i)=>x.classList.toggle('played',i/bar.children.length<d/12)));
  seaFrame=requestAnimationFrame(tick);
 }
 tick();seaTimer=setTimeout(stopSea,12050)
 }catch{stopSea();toast('当前浏览器不支持音效')}
}
let read=null,readWatch;
function stopRead(){
 if(read){read=null;window.speechSynthesis?.cancel()}
 clearTimeout(readWatch);let b=$('#player');if(b)b.hidden=true;
 $$('.speaking').forEach(el=>el.classList.remove('speaking'));$('.readButton')?.classList.remove('on')
}
function beginRead(list=[0,3]){
 if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){toast('当前浏览器暂不支持语音朗读');return}
 stopSea();stopRead();
 if(current!=='chat')render('chat');
 let job=read={list,pos:0,paused:false};let p=$('#player');
 function next(){
  if(read!==job)return;
  if(job.pos>=list.length){stopRead();return}
  let k=list[job.pos],m=messages[k];
  let ut=job.ut=new SpeechSynthesisUtterance((prefs.language==='ko'?m.ko:prefs.changes.includes(k)?m.fresh:m.zh).replace(/🌊|ㅎㅎ/g,'').trim());
  ut.lang=prefs.language==='ko'?'ko-KR':'zh-CN';ut.rate=.92;
  let choices=speechSynthesis.getVoices(),v=choices.find(v=>v.lang.replace('_','-').toLowerCase()===ut.lang.toLowerCase()&&v.localService)||choices.find(v=>v.lang.startsWith(prefs.language));
  if(v)ut.voice=v;
  $$('.speaking').forEach(el=>el.classList.remove('speaking'));$('#msg'+k)?.classList.add('speaking');
  $('.readButton')?.classList.add('on');
  p.hidden=false;p.innerHTML=ic('headphones',19)+'<button class="read-label" data-act="voice">系统朗读 · '+(prefs.language==='ko'?'韩语':'中文')+' '+(job.pos+1)+' / '+list.length+'</button>'+btn('pauseRead','pause','暂停朗读','pauseRead',18)+btn('stopRead','close','停止朗读','',18);
  $('#msg'+k)?.scrollIntoView({block:'nearest'});
  ut.onend=()=>{if(read===job){clearTimeout(readWatch);job.pos++;next()}};
  ut.onerror=()=>{if(read===job){stopRead();toast('请检查设备是否已安装对应语音包')}};
  readWatch=setTimeout(()=>{if(read===job&&!job.paused){stopRead();toast('请检查系统朗读设置')}},13500);
  if(speechSynthesis.paused)speechSynthesis.resume();speechSynthesis.speak(ut)
 }
 next()
}

function act(action){
 $('#toast').classList.remove('on');
 let [a,id]=action.split('-'),n=+id;
 if(['menu','settings','profile','help','search','stars','msg','photo','tr','voice','merge','reset'].includes(a)){
   if($('#keyboard'))$('#keyboard').hidden=true;
   stopRead();
   showPanel(a,n);return
 }
 if(a==='dismiss'){hidePanel();return}
 if(!story.hidden&&musicAction(a,id))return;
 switch(a){
 case 'year':openYear();break;
 case 'storyNext':movePage(1);break;
 case 'storyPrev':movePage(-1);break;
 case 'storyEnd':endYear();break;
 case 'turn':setPage(n);break;
 case 'night':draft='晚安，明天见 🌙';endYear();if(current!=='chat')render('chat');$('#compose').value=draft;syncField();scrollEnd();$('#compose').focus();break;
 case 'saveCard':savePoster();break;
 case 'showNote':$('.polaroid')?.classList.toggle('flip');break;
 case 'wish':newWish();break;
 case 'again':setPage(0);break;
 case 'list':case 'chat':stopRead();stopSea();render(a);break;
 case 'send':send();break;
 case 'emoji':case 'extras':inputMenu(a);break;
 case 'insert':editText(id);break;
 case 'jump':jump(n);break;
 case 'sea':playSea();break;
 case 'toggle':prefs[id]=!prefs[id];save();render(current,true);showPanel('settings');break;
 case 'lang':prefs.language=id;save();stopRead();showPanel('voice');break;
 case 'narrate':if(read)stopRead();else beginRead();break;
 case 'startRead':case 'read':hidePanel();beginRead(id?[n]:undefined);break;
 case 'stopRead':stopRead();break;
 case 'pauseRead':if(!read)break;read.paused=!read.paused;
 if(read.paused){speechSynthesis.pause();clearTimeout(readWatch)}else speechSynthesis.resume();
 $('.pauseRead').innerHTML=ic(read.paused?'play':'pause',18);
 $('.pauseRead').setAttribute('aria-label',read.paused?'继续朗读':'暂停朗读');$('.pauseRead').title=$('.pauseRead').getAttribute('aria-label');break;
 case 'join':prefs.joined=!prefs.joined;save();render(current,true);showPanel('profile');toast(prefs.joined?'已模拟继承天数':'当前为继承前的演示状态');break;
 case 'change':if(prefs.changes.includes(n)&&prefs.translation)prefs.changes=prefs.changes.filter(k=>k!==n);else if(!prefs.changes.includes(n))prefs.changes.push(n);prefs.translation=true;save();hidePanel();render(current,true);break;
 case 'remove':prefs.replies.splice(n-5,1);prefs.stars=prefs.stars.filter(k=>k!==n).map(k=>k>n?k-1:k);save();hidePanel();render(current,true);break;
 case 'fav':let remove=prefs.stars.includes(n);prefs.stars=remove?prefs.stars.filter(k=>k!==n):[...prefs.stars,n];save();hidePanel();render(current,true);toast(remove?'已取消收藏':'已收藏，可在聊天菜单里查看');break;
 case 'confirmReset':try{localStorage.removeItem(key)}catch{} location.reload();break;
 }
}
document.addEventListener('click',e=>{
 if(held){held=false;e.preventDefault();return}
 if(e.target===overlay){hidePanel();return}
 let el=e.target.closest('[data-act]');
 if(el){act(el.dataset.act);return}
 if(!story.hidden&&e.target.closest('.storypage')){
  let area=story.getBoundingClientRect();movePage(e.clientX<area.left+area.width*.35?-1:1)
 }else if($('#keyboard'))$('#keyboard').hidden=true;
});
document.addEventListener('input',e=>{
 if(e.target.id==='compose'){draft=e.target.value;syncField()}
 if(e.target.id==='searchField')$('#results').innerHTML=starsList(e.target.value,false)
});
document.addEventListener('focusin',e=>{if(e.target.id==='compose'){$('#keyboard').hidden=true;scrollEnd()}});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
 if(!overlay.hidden)hidePanel();else if(!story.hidden)endYear();else if($('#keyboard')&&!$('#keyboard').hidden)$('#keyboard').hidden=true;else if(read)stopRead();else if(current==='chat')act('list')
 }
 if(!story.hidden&&overlay.hidden&&['ArrowLeft','ArrowRight'].includes(e.key))movePage(e.key==='ArrowLeft'?-1:1);
 if(e.target.id==='compose'&&e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&e.keyCode!==229){e.preventDefault();send()}
 if(!overlay.hidden&&e.key==='Tab'){let els=[...overlay.querySelectorAll('input,button')],edge=e.shiftKey?els[0]:els.at(-1);if(document.activeElement===edge){e.preventDefault();(e.shiftKey?els.at(-1):els[0]).focus()}}
});
view.addEventListener('contextmenu',e=>{if(e.target.closest('[data-msg]'))e.preventDefault()});
document.addEventListener('pointerdown',e=>{
 held=false;let msg=e.target.closest('[data-msg]');
 if(msg)holding=setTimeout(()=>{held=true;showPanel('msg',+msg.dataset.msg);setTimeout(()=>held=false,620)},540);
});
for(let k of ['pointerup','pointermove','pointercancel'])document.addEventListener(k,()=>clearTimeout(holding));
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopSea();stopRead()}});
$$('[data-icon]').forEach(t=>t.innerHTML=ic(t.dataset.icon,18));
resizeDevice();render();


