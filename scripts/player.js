(() => {
  const modal = document.querySelector('.theater');
  if (!modal) return;
  const open = document.querySelector('.watch');
  const canvas = modal.querySelector('canvas');
  const sound = modal.querySelector('audio');
  const counter = modal.querySelector('.counter');
  const seek = modal.querySelector('#seek');
  const toggle = modal.querySelector('.start');
  const mute = modal.querySelector('.mute');
  const stage = modal.querySelector('.stage');
  const fs = modal.querySelector('.fullscreen');
  const help = modal.querySelector('.playerHelp');
  let ready=false, playing=false, silent=false, pos=0, offset=0, raf=0, last=-1;
  sound.volume=.63;
  function paint(t){
    pos=Math.max(0,Math.min(t,24));
    if(ready)paintReel(canvas,pos);
    counter.textContent='00:'+String(Math.floor(pos)).padStart(2,'0')+' / 00:24';
    seek.value=pos;
  }
  function tick(stamp){
    if(!playing)return;
    if(stamp-last>31){
      last=stamp;
      paint(silent?(stamp-offset)/1000:sound.currentTime);
      if(pos>=24){pause();return}
    }
    raf=requestAnimationFrame(tick);
  }
  function state(){
    toggle.classList.toggle('alt',!playing);
    toggle.setAttribute('aria-label',playing?'Pause':'Play');
    mute.classList.toggle('alt',sound.muted||silent);
    mute.setAttribute('aria-label',sound.muted?'Unmute soundtrack':'Mute soundtrack');
  }
  function pause(){
    playing=false;
    sound.pause();
    cancelAnimationFrame(raf);
    state();
  }
  function trySound(){
    silent=true;
    offset=performance.now()-1000*pos;
    mute.disabled=true;
    help.textContent='Audio unavailable. Playing the reel silently.';
    state();
  }
  function play(){
    if(playing||!ready||!modal.open)return;
    if(pos>=23.99)paint(0);
    playing=true;
    offset=performance.now()-1000*pos;
    if(!silent){
      sound.currentTime=pos;
      sound.play().catch(()=>{if(playing)trySound()});
    }
    last=-1;
    state();
    raf=requestAnimationFrame(tick);
  }
  function move(t){
    paint(t);
    offset=performance.now()-1000*pos;
    if(!silent)sound.currentTime=pos;
  }
  function togglePlay(){playing?pause():play()}
  open.addEventListener('click',async()=>{
    modal.showModal();pos=0;
    canvas.width=window.innerWidth<650?960:1600;
    canvas.height=canvas.width*9/16;
    help.textContent='Loading showreel…';
    try{
      await prepareReel();
      ready=true;
      help.textContent='';
      paint(0);
      play();
    }catch{
      help.textContent='The reel could not load. The projects are also listed under Work.';
      pause();
    }
  });
  modal.addEventListener('close',()=>{pause();if(document.fullscreenElement===stage)document.exitFullscreen()});
  document.addEventListener('fullscreenchange',()=>{fs.setAttribute('aria-label',document.fullscreenElement?'Exit fullscreen':'Enter fullscreen')});
  sound.addEventListener('ended',()=>{paint(24);pause()});
  sound.addEventListener('error',()=>{if(playing)trySound()});
  toggle.onclick=canvas.onclick=togglePlay;
  mute.onclick=()=>{sound.muted=!sound.muted; state()};
  seek.oninput=()=>move(+seek.value);
  if(!stage.requestFullscreen||!document.fullscreenEnabled)fs.hidden=true;
  fs.onclick=async()=>{
    try{document.fullscreenElement?await document.exitFullscreen():await stage.requestFullscreen()}
    catch{help.textContent='Fullscreen is unavailable here.'}
  };
  modal.onkeydown=e=>{
    if(e.target===seek)return;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();move(pos+(e.key==='ArrowLeft'?-3:3));
    }
    if(e.key===' '&&e.target.tagName!=='BUTTON'){e.preventDefault();togglePlay()}
  };
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
})();
