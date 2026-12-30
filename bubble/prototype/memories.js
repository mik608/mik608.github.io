'use strict';
// Fictional, local-only data for the 2026 prototype. Each vector gives the
// listen counts for morning, daytime, evening and late night respectively.
const songs = [
 ['Blue Hour Letters','Lumi Cove','06.18','20:17',[12,19,32,64],'那就放这首吧，一边听一边看月亮。'],
 ['Window Seat','Noa Vale','03.17','18:04',[38,21,18,9],'坐靠窗的位置听这首，外面的树会踩着鼓点跑。'],
 ['Apricot Rain','Minu Park','09.06','19:12',[5,29,23,6],'你那儿也下雨了吗？这首送给没带伞的你。'],
 ['Cloud Pocket','Ivvy Row','01.08','09:24',[13,9,23,8],'刚拉开窗帘，随机播放正好切到这首。'],
 ['Tidepool Radio','Lowell June','05.05','16:27',[8,10,17,12],'耳机戴好，仔细听前奏里的水声。'],
 ['Soft Landing','Taro Vale','02.22','23:41',[2,7,11,23],'今天练习结束了，陪我走回去吧。'],
 ['Soda Sky','Mell Rue','07.18','13:55',[7,15,10,8],'这首听起来像刚从冰箱拿出来的汽水。'],
 ['Round Trip to June','Nell Ciel','06.02','08:07',[15,6,12,5],'早呀，今天路上在听这个。'],
 ['Midnight Bicycle','Lumi Cove','08.27','22:31',[1,6,6,22],'适合晚上骑车兜风。记得看路！'],
 ['After the Credits','Eun Brook','04.12','21:57',[2,5,7,17],'刚看完电影，还舍不得离开座位。'],
 ['Cotton Orbit','Jio Rue','02.06','00:18',[0,6,3,18],'给还没睡的你，听完这首就晚安。'],
 ['Dear November','Noa Vale','11.01','10:16',[8,4,8,5],'十一月的第一首歌就选它了。'],
 ['Palm-Sized Sun','Dawn Loom','04.29','11:21',[4,7,2,10],'楼下的小猫今天也在晒太阳。'],
 ['Seven Stops Away','Nell Ciel','10.19','17:15',[1,3,11,6],'猜猜我又坐过了几站。'],
 ['Polaroid Weather','Ivvy Row','05.24','13:47',[4,5,2,8],'拍照的那天店里放的歌，终于找到了。'],
 ['Map of the Wind','Taro Vale','03.28','17:32',[2,2,8,5],'起风的时候特别想听这首。'],
 ['A Little Bluer','Lumi Cove','08.10','18:43',[1,1,5,9],'今天的天空比昨天更蓝一点。'],
 ['Another Take','Jio Rue','01.26','16:01',[2,6,1,5],'今天在练习室循环了好多次。'],
 ['Sleepy Taxi','Eun Brook','09.23','23:18',[0,1,3,9],'快到家了，这首歌还剩一分钟。'],
 ['Pear Jam','Mell Rue','07.03','09:12',[4,4,1,2],'边烤面包边听，差点忘了时间。'],
 ['Moss on Paper','Minu Park','11.20','15:35',[1,4,1,4],'今天在书店听到的，安静得刚刚好。'],
 ['Slow Elevator','Lowell June','03.01','19:50',[0,3,1,4],'电梯到一楼时刚好唱完。'],
 ['Warm Mittens','Dawn Loom','12.05','07:51',[3,1,0,3],'好冷！出门记得把手揣进口袋。'],
 ['Lost Umbrella','Minu Park','06.30','15:03',[0,1,1,3],'又下雨了。上回那把伞到底放哪了？'],
 ['Tiny Satellites','Ivvy Row','10.08','21:44',[1,0,1,2],'今晚抬头看见一颗会动的星星。'],
 ['Canvas Sneakers','Noa Vale','05.16','12:09',[0,1,1,1],'穿了新鞋，决定多走一站。'],
 ['Half a Snowflake','Eun Brook','12.15','20:12',[0,0,0,1],'等初雪的时候可以听听。'],
 ['Beach Bus','Mell Rue','07.29','16:35',[0,0,0,0],'从海边回来的巴士上放了这首。'],
 ['Hello, Fig Tree','Taro Vale','08.31','12:26',[0,0,0,0],'趁夏天还没走远，再分享一首。'],
 ['Sea Glass Club','Lowell June','09.29','18:20',[0,0,0,0],'拍完日落才发现耳机里一直是这首。'],
 ['Lemon Streetlight','Dawn Loom','11.26','21:03',[0,0,0,0],'这首歌让我想起家门口那盏路灯。'],
 ['Winter Postmark','Nell Ciel','12.23','19:06',[0,0,0,0],'提前寄给你的冬日小礼物。']
].map(([title,artist,date,time,byHour,note],id)=>({id,title,artist,date,time,byHour,note,plays:byHour.reduce((n,v)=>n+v,0)}));
const chats=[232,174,327,253,246,418,369,303,255,244,208,257];
const days=[19,16,25,20,23,28,26,24,22,23,22,20];
const sums=a=>a.reduce((s,n)=>s+n,0);
const totalPlays=sums(songs.map(s=>s.plays)), heard=songs.filter(s=>s.plays).length;
const times=[
 ['清晨','05:00 – 10:59','有些早晨，从他的歌单开始。'],
 ['白天','11:00 – 16:59','午后的耳机里，有一小段假期。'],
 ['傍晚','17:00 – 20:59','回家的路上，天空慢慢变色。'],
 ['深夜','21:00 – 04:59','夜深时，你最常听 YU 分享的歌。']
].map(([label,range,line],i)=>({label,range,line,plays:sums(songs.map(s=>s.byHour[i])),song:songs.reduce((best,s)=>s.byHour[i]>best.byHour[i]?s:best)}));
const notes = [
 ['03.17','23:46','明天也一起加油吧，晚安。'],
 ['07.09','02:13','睡着了吗？醒来再回我吧。晚安 🌙'],
 ['10.28','22:51','今天辛苦啦，好好睡一觉。'],
 ['12.02','23:18','晚安，做个有海的梦。']
];
const musicGlyph='<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 17V5l13-3v12M8 9l13-3"/><ellipse cx="5" cy="17.8" rx="3" ry="2.5"/><ellipse cx="18" cy="15" rx="3" ry="2.5"/></svg>';
const peak=a=>a.indexOf(Math.max(...a));
const leadingMonth=peak(chats);
const favoriteTime=peak(times.map(t=>t.plays));
let focusMonth=leadingMonth,focusTime=favoriteTime,sortMusic='plays',musicScroll=0;
function count(n){return n.toLocaleString('en-US')}
function art(s){
 // Small generative sleeves are displayed in the track list and the yearbook.
 let palette=s.id<7?s.id:7+(s.id-7)%6,seed=(s.id*47)%360;
 return '<span aria-hidden="true" class="album a'+palette+'" style="--hue:'+seed+'deg"><b></b><i></i><small>'+s.title.charAt(0)+'</small></span>';
}
function songRow(s,kind,rank=''){
 let byTime=kind==='hour';
 const plays=byTime?s.byHour[focusTime]:s.plays;
 const detail=kind==='list'?s.date+' · '+s.artist:s.artist;
 return '<button class="song-row" data-act="'+(kind==='list'?'entry':'song')+'-'+s.id+'">'+(rank?'<i class="ranking">'+rank+'</i>':'')+art(s)+'<span class="label"><b>'+s.title+'</b><small>'+detail+'</small></span><span class="played-count">'+(plays?'<strong>'+plays+'</strong> 遍':'待初听')+'</span>'+ic('right',15)+'</button>'
}
function openList(reset){
 if(reset){musicScroll=0;sortMusic='plays'}
 let list=songs.slice();
 if(sortMusic==='time')list.sort((a,b)=>a.date.localeCompare(b.date));
 if(sortMusic==='new')list=list.filter(s=>!s.plays);
 const tabs=[['plays','播放次数'],['time','分享日期'],['new','待初听 · '+(songs.length-heard)]];
 const sort=tabs.map(([order,label])=>'<button data-act="sortmusic-'+order+'" aria-pressed="'+(order===sortMusic)+'">'+label+'</button>').join('');
 panel('YU 的 '+songs.length+' 首荐歌','<div class="song-filter">'+sort+'</div><div class="library">'+list.map(s=>songRow(s,'list')).join('')+'</div><p class="fine center">虚构曲目 · 仅展示听歌记录</p>','songs-sheet');
 $('.sheet-body').scrollTop=musicScroll;
}
function songDetails(i,fromList=false){
 if(fromList)musicScroll=$('.sheet-body').scrollTop;
 let s=songs[i],most=peak(s.byHour);
 let returnBtn=fromList?'<button class="returnlist" data-act="returnlist">'+ic('back',18)+' 回到歌单</button>':'';
 const context=i===0?'<div class="prior-line">20:16　你那边也看得到月亮吗？</div>':'';
 let block='<div class="entry-meta">'+avatar+'<span>YU '+badge+'</span><small>'+s.date+(i===0?'':'　'+s.time)+'</small></div>'+context+'<p class="artist-line">'+(i===0?'<small>20:17　</small>':'')+s.note+'</p><div class="shared-record">'+art(s)+'<div><b>'+s.title+'</b><p>'+s.artist+'</p></div></div>';
 const storyLine=s.plays?'<p class="hist-title">从 '+Number(s.date.slice(0,2))+' 月 '+Number(s.date.slice(-2))+' 日起，你听了 <b>'+s.plays+'</b> 遍</p><div class="mini-hist">'+s.byHour.map((v,k)=>'<div class="'+(k===most?'strong':'')+'"><b>'+v+'</b><span style="--bar:'+(v/s.byHour[most])+'"></span>'+times[k].label+'</div>').join('')+'</div>':'<p class="zero-plays">这首歌还没听过，留给下一次相遇。</p>';
 panel('分享那天',returnBtn+'<section class="throwback">'+block+'</section>'+storyLine+'<p class="fine center">2026 年度听歌记录 · 演示数据</p>','one-song');
}
function monthly(){
 return '<div class="chapter-intro"><div class="tiny">'+ic('chat',18)+' 聊天日历</div><p>这一年，有 '+sums(days)+' 天收到 YU 的消息</p><h2><em>'+count(sums(chats))+'</em> 条</h2><p>从一句早安，到凌晨的晚安。</p></div><div class="month-wrap"><div class="month-grid" aria-label="每月消息数">'+chats.map((v,i)=>'<button data-act="month-'+i+'" aria-label="'+(i+1)+'月，'+v+'条" aria-pressed="'+(focusMonth===i)+'"><span style="--factor:'+(v/chats[leadingMonth])+'"></span><small>'+(i+1)+'</small></button>').join('')+'</div><p id="month-copy" aria-live="polite"></p></div><small class="foot-note">点月份，看看那时收到了多少条</small>'
}
function monthAt(i){
 focusMonth=i;
 $$('.month-grid button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
 $('#month-copy').innerHTML='<b>'+(i+1)+' 月'+(leadingMonth===i?' · 消息最多':'')+'</b><span>'+days[i]+' 天，'+chats[i]+' 条消息</span>'
}
function recordSlide(){
 let s=songs[0];
 return '<div class="chapter-intro"><div class="tiny">'+musicGlyph+' 年度单曲</div><p>发来月亮照片的一分钟后，<br>YU 又分享了这首歌。</p></div><button class="album-box" data-act="song-0" aria-label="回看这首歌的分享消息"><span class="vinyl"><i></i></span><span class="sleeve"><small>LUMI COVE</small><b>Blue Hour<br>Letters</b></span></button><div class="record-title">'+s.title+'<small>'+s.artist+'</small></div><h2 class="play-copy">后来，你听了 <em>'+s.plays+'</em> 遍</h2><button class="detail-btn" data-act="song-0">'+ic('chat',17)+' 回看 6 月 18 日的消息</button>'
}
function chartSlide(){
 return '<div class="chapter-intro"><div class="tiny">'+musicGlyph+' 年度歌单</div><p>YU 分享的 '+songs.length+' 首歌，你听过 '+heard+' 首</p><h2>一共听了 <em>'+count(totalPlays)+'</em> 遍</h2></div><div class="top-list"><div class="top-caption"><span>循环最多的三首歌</span><small>TOP 03</small></div>'+songs.slice(0,3).map((s,i)=>songRow(s,'rank',i+1)).join('')+'</div><button class="detail-btn" data-act="alltracks">'+musicGlyph+' 查看全部 '+songs.length+' 首</button>'
}
function hourSlide(){
 return '<div class="tiny">'+ic('headphones',19)+' 你的听歌时刻</div><div class="time-copy" aria-live="polite"></div><div class="phase-grid" aria-label="按时段查看听歌次数">'+times.map(({label,plays},i)=>'<button data-act="period-'+i+'" aria-label="'+label+' '+plays+'遍"><span class="sky-mini"><b></b></span>'+label+'</button>').join('')+'</div><div class="phase-track"></div>'
}
function periodAt(i){
 focusTime=i;let item=times[i];
 $('.hour-slide').dataset.period=i;screenEl.classList.toggle('night',i===3);
 $('.time-copy').innerHTML='<p>'+item.line+'</p><h2><em>'+item.plays+'</em> 遍</h2><p class="span-label">'+item.range+'</p>';
 $$('.phase-grid button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
 $('.phase-track').innerHTML='<p>'+item.label+'最常听的歌</p>'+songRow(item.song,'hour')
}
function musicAction(a,id){
 switch(a){
 case 'month':monthAt(+id);break;
 case 'period':periodAt(+id);break;
 case 'song':songDetails(+id);break;
 case 'entry':songDetails(+id,true);break;
 case 'alltracks':openList(true);break;
 case 'returnlist':openList(false);break;
 case 'sortmusic':sortMusic=id;musicScroll=0;openList(false);break;
 default:return false
 }
 return true;
}
let noteIndex=1, startTouch=null, movedAt=0,previousButton;
function newWish(){noteIndex=(noteIndex+1)%notes.length;showWish()}
function showWish(){
 const [d,t,txt]=notes[noteIndex];let wish=$('.wish');
 wish.innerHTML='<span>'+d+'　'+t+'</span><b>'+txt+'</b><small>'+ic('star',16)+' 轻触换一句</small>';
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)wish.animate([{opacity:.3,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:280})
}
function openYear(first=0){
 noteIndex=1;focusTime=favoriteTime;focusMonth=leadingMonth;
 previousButton=document.activeElement;
 hidePanel();stopRead();stopSea();if($('#keyboard'))$('#keyboard').hidden=true;
 view.inert=true;story.hidden=false;
 setPage(first)
}
function endYear(){
 stopSea();page=-1;story.hidden=true;story.innerHTML='';view.inert=false;screenEl.classList.remove('night');
 if(previousButton?.isConnected)previousButton.focus({preventScroll:true});
}
const chapters=[
 ['page0',()=>'<div class="cover-copy"><p class="eyeline">BUBBLE　·　YEAR IN REVIEW</p><h1>2026</h1><h2>我和 YU 的这一年</h2><p>12 月 24 日，今天是第 '+hDays()+' 天。</p></div><div class="prints"><div class="underprint"></div><div class="frontprint"><img src="media/yu.webp" alt="海边回头的 YU"><span>YU &amp; ME　♡　DEC 24</span></div></div>'],
 ['month-slide',monthly],
 ['page1',()=>'<div class="story-copy"><div class="tiny">'+ic('photo',18)+' 这一年的相册</div><p>今年，YU 发来了</p><h2><em>217</em> 张照片</h2></div><button class="polaroid" data-act="showNote"><span class="flipinner"><span class="printa"><img src="media/moon.webp" alt="暮色里的月亮"><b>06.18　·　海边的月亮</b></span><span class="printb"><span>'+avatar+' YU</span><strong>너도 달 보여? 🌙</strong>你那边也看得到月亮吗？<small>06.18　20:16</small></span></span></button><div class="taphint">轻触相片，翻看那天的消息</div>'],
 ['record-slide',recordSlide],
 ['chart-slide',chartSlide],
 ['hour-slide',hourSlide],
 ['page2',()=>'<div class="story-copy"><div class="tiny">'+ic('headphones',18)+' 今天的海边</div><h2>把海浪声<br>也寄给你。</h2><p>12 月 24 日，17:29<br>隔着耳机，听了同一片海。</p></div><div class="sea-ring"><button data-act="sea" class="sea-control"></button><div>00:12　 /　海浪音效</div></div>'],
 ['page3',()=>'<div class="story-copy"><div class="tiny">'+ic('moon',18)+' 睡前的消息</div><p>今年，收到过 YU 的</p><h2><em>86</em> 句晚安</h2><p>最晚的一句，停在凌晨 2:13。</p></div><button class="wish" data-act="wish" aria-live="polite"></button>'],
 ['page4',()=>'<div class="closing"><div class="tiny">YU　×　ME　 /　2026</div><h2>今晚，换我<br>先说晚安。</h2><div class="totals"><div><b>'+hDays()+'</b>天陪伴</div><div><b>217</b>张照片</div><div><b>86</b>句晚安</div></div><button class="lastsong" data-act="alltracks">'+musicGlyph+' 你的年度歌单 · '+totalPlays+' 遍</button><p>演示数据 · 统计截至 12 月 24 日</p></div>']
];
const finalPage=chapters.length-1;
function movePage(dir){
 if(page+dir<0||page+dir>finalPage)return;
 setPage(page+dir);
}
function setPage(p){
 if(!chapters[p])return;
 stopSea();let rev=page>p;page=p;const [theme,html]=chapters[p];
 screenEl.classList.toggle('night',['page2','page3','page4'].includes(theme));
 const progress=chapters.map((_,i)=>'<button class="'+(i<=p?'passed':'')+'" data-act="turn-'+i+'" aria-label="年度回忆第 '+(i+1)+' 页" '+(p===i?'aria-current="step"':'')+'></button>').join('');
 let nav='<div class="storytop"><div class="steps">'+progress+'</div><div class="stitle"><div class="mini-id">'+avatar+' YU<span>·</span>年度回忆</div>'+btn('storyEnd','close','关闭年度回忆','',22)+'</div></div>';
 let bottom=p===0?'<button class="start" data-act="storyNext">翻开这一年</button><small>左右滑动翻页　·　演示数据</small>':p<finalPage?'<button class="s-prev" data-act="storyPrev">上一页</button><span>'+(p+1)+' / '+chapters.length+'</span><button class="s-next" data-act="storyNext">下一页</button>':
 '<button data-act="night" class="start">去说晚安</button><div class="lastact"><button data-act="saveCard">'+ic('download',17)+' 保存纪念卡</button><button data-act="again">'+ic('undo',17)+' 再看一次</button></div>';
 story.innerHTML='<div class="storypage '+theme+' '+(rev?'prev':'')+'">'+nav+'<section class="frame">'+html()+'</section><div class="storybottom">'+bottom+'</div></div>';
 if(theme==='page3')showWish();
 if(theme==='hour-slide')periodAt(focusTime);
 if(theme==='month-slide')monthAt(focusMonth);
 syncAudio();$('.storytop .ib')?.focus({preventScroll:true})
}
story.addEventListener('touchstart',e=>{startTouch=e.touches[0]},{passive:true});
story.addEventListener('touchend',e=>{
 if(!startTouch)return;
 let dx=e.changedTouches[0].clientX-startTouch.clientX,dy=e.changedTouches[0].clientY-startTouch.clientY;
 startTouch=null;
 if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)){movedAt=Date.now();movePage(dx<0?1:-1)}
},{passive:true});
story.addEventListener('click',e=>{if(Date.now()-movedAt<350)e.stopPropagation()},true);
function loadPhoto(src){return new Promise((resolve,reject)=>{let img=new Image();img.onload=()=>resolve(img);img.onerror=reject;img.src=src})}
async function savePoster(){
 try{
 let pic=await loadPhoto('media/moon.webp'),canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1620;
 let c=canvas.getContext('2d');c.drawImage(pic,0,0,1080,1620);
 let tint=c.createLinearGradient(0,0,0,1620);tint.addColorStop(0,'rgba(16,29,74,.04)');tint.addColorStop(.34,'rgba(16,29,74,.12)');tint.addColorStop(1,'rgba(8,21,60,.8)');c.fillStyle=tint;c.fillRect(0,0,1080,1620);
 c.fillStyle='#fff';c.textAlign='center';
 let text=(t,y,size,w=500,x=540)=>{c.font=w+' '+size+'px "PingFang SC", "Microsoft YaHei", Arial, sans-serif';c.fillText(t,x,y)};
 text('B U B B L E      /      2 0 2 6',130,32,600);text('YU   ×   ME',524,108,700);text('我和你的这一年',609,49);
 c.fillStyle='rgba(255,255,255,.17)';c.beginPath();c.roundRect(100,735,880,282,42);c.fill();c.fillStyle='#fff';
 text('年度单曲   /   '+songs[0].plays+' 遍',809,39);text(songs[0].title,893,68,650);text(songs.length+' 首荐歌里，你听过 '+heard+' 首，共 '+totalPlays+' 遍',964,36);
 [hDays(),217,86].forEach((n,i)=>{text(String(n),1195,91,600,i*310+230);text(['天陪伴','张照片','句晚安'][i],1265,39,400,i*310+230)});
 text('2026.12.24    ·    年度回忆    ·    演示数据',1518,31);
 let url=canvas.toDataURL('image/jpeg',.94);
 panel('年度纪念卡','<img class="poster" alt="2026 我和 YU 的纪念卡" src="'+url+'"><a class="primary" download="bubble-yu-2026.jpg" href="'+url+'">下载图片</a><p class="fine center">手机也可长按图片保存</p>','poster-sheet');
 }catch{toast('当前无法保存，试试截屏纪念吧')}
}
function openChapter(){
 if(location.hash==='#music')openYear(3);
 if(location.hash==='#year')openYear();
}
openChapter();
window.addEventListener('hashchange',openChapter);


