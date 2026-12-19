(() => {
  const key='mb-film-motion';
  const pref=matchMedia('(prefers-reduced-motion: reduce)');
  let choice;
  try {choice=localStorage.getItem(key)} catch {}
  function set(off) {
    document.documentElement.classList.toggle('still',off);
    dispatchEvent(new Event('motionchange'));
  }
  set(choice ? choice==='off' : pref.matches);
  pref.addEventListener('change',()=>{if(!choice)set(pref.matches)});
  window.switchMotion=()=>{
    const pause=!document.documentElement.classList.contains('still');
    choice=pause?'off':'on';
    try {localStorage.setItem(key,choice)} catch {}
    set(pause);
  };
})();

// Start before the first paint. Returning via Back or jumping to a section skips the opener.
(() => {
  const root=document.documentElement;
  if (!profile.showIntro || !root.hasAttribute('data-entrance') || root.classList.contains('still')) return;
  if (location.hash && location.hash!=='#/index' && location.hash!=='#top') return;
  const visit=performance.getEntriesByType('navigation')[0];
  if (visit?.type==='back_forward') return;
  if (visit?.type==='navigate' && document.referrer) {
    const from=new URL(document.referrer);
    if (from.origin===location.origin && /\/(about|skills|projects|resume|goals|contact)\.html$/.test(from.pathname)) return;
  }
  const inputs=['pointerdown','touchstart','wheel','keydown','scroll','hashchange','motionchange','pagehide'];
  const finish=()=>{
    root.classList.remove('opening','framing');
    for (const event of inputs) window.removeEventListener(event,finish,true);
    document.removeEventListener('animationend',ended);
    clearTimeout(fallback);
  };
  const ended=event=>{if (event.animationName==='wideShot') finish()};
  let fallback;
  for (const event of inputs) window.addEventListener(event,finish,{capture:true,passive:true});
  document.addEventListener('animationend',ended);
  root.classList.add('opening','framing');
  // Give the browser a complete first frame before starting the animation clock.
  document.addEventListener('DOMContentLoaded',()=>{
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      if(!root.classList.contains('opening'))return;
      root.classList.remove('framing');
      fallback=setTimeout(finish,3600);
    }));
  },{once:true});
})();
