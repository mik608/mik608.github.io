// The case viewer can jump to scenes without leaving the prototype.
(() => {
  const scenes=['chat','list','voice','merge','year','album','songs','clock','end'];
  function jumpToScene(name,count=4){
    if(!scenes.includes(name)) return;
    if(Number.isInteger(count)&&count>=0&&count<=12)overlapDays=count;
    if(!overlay.hidden)hidePanel();
    if(!story.hidden)endYear();
    stopSea();stopRead();
    $('#toast').classList.remove('on');
    prefs.joined=name!=='merge';
    render(name==='list'?'list':'chat');
    if(name==='voice')showPanel('voice');
    if(name==='merge')showPanel('merge');
    const chapters={year:0,album:3,songs:4,clock:5,end:8};
    if(name in chapters)openYear(chapters[name]);
  }
  window.addEventListener('message',e=>{
    if(e.source===parent&&e.data?.channel==='bubble500') jumpToScene(e.data.scene,e.data.overlap);
  });
  if(location.hash!=='#music'&&location.hash!=='#year')jumpToScene(location.hash.slice(1));
})();
