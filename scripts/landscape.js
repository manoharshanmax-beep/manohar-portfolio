(() => {
  const control=document.querySelector('.motion');
  const reduced=()=>document.documentElement.classList.contains('still');
  
  const hero=document.querySelector('.hero');
  function update(){
    const off=reduced();
    control.title=off?'Play animations':'Pause animations';
    control.setAttribute('aria-label',control.title);
    control.querySelector('span').textContent=off?'Motion off':'Motion on';
    if(off && document.getAnimations) document.getAnimations().filter(a=>a.id==='reveal').forEach(a=>a.cancel());
  }
  control.onclick=window.switchMotion;
  addEventListener('motionchange',update);
  update();
  if('IntersectionObserver' in window && Element.prototype.animate){
    const observer=new IntersectionObserver(entries=>{
      for(const {target,isIntersecting} of entries){
        if(!isIntersecting)continue;
        observer.unobserve(target);
        if(!reduced())target.animate([{opacity:0,transform:'translateY(26px)'},{opacity:1,transform:'none'}],{id:'reveal',duration:660,easing:'ease-out'});
      }
    },{threshold:.05});
    document.querySelectorAll('.gallery article,.rows article,.intro-card').forEach(node=>observer.observe(node));
  }
  if(!hero)return;
  const clock=hero.querySelector('time');
  const local=new Intl.DateTimeFormat('en-IN',{timeZone:profile.timeZone,hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZoneName:profile.timeZone === 'Asia/Kolkata' ? undefined : 'short'});
  function setLocal(){clock.textContent=local.format(Date.now()) + (profile.timeZone === "Asia/Kolkata" ? " IST" : "")}
  setLocal();setInterval(setLocal,15000);
  // Subtle depth response and independent gliding paths above the tree line.
  const canvas=hero.querySelector('.flock');
  const ctx=canvas.getContext('2d');
  let x=0,y=0,dx=0,dy=0,w,h,last=-100,t=0,raf,visible=true,scroll=-1;
  function size(){
    const rect=hero.getBoundingClientRect();
    w=rect.width;h=rect.height;
    const d=Math.min(2,devicePixelRatio);
    canvas.width=w*d;canvas.height=h*d;
    ctx.setTransform(d,0,0,d,0,0);
    paint();
  }
  function paint(){
    ctx.clearRect(0,h*.29,w,h*.31);
    if(!w)return;
    const mobile=w<=760;
    const base=((t/62000+.135)%1.36)-.04;
    const top=h*(mobile?.413:.465);
    for(let j=0;j<8;j++){
      const k=j*19.43;
      const a=w*(base+(j*.019+Math.sin(k)*.042))-.45*x;
      const b=top+(Math.sin(k*32)*.045+Math.cos(t/3500+j)*.009)*h;
      const scale=(.74+.37*Math.cos(k))*Math.min(14,Math.max(6,w*.0095));
      const flap=Math.sin(t*.0065+k)*(.5+.5*Math.cos(t*.0015+k));
      ctx.save();
      ctx.translate(a,b);
      ctx.rotate(.16*Math.cos(k+t/1400));
      ctx.scale(scale,scale);
      ctx.fillStyle='rgba(12,23,29,'+(.55+.25*Math.cos(k))+')';
      const wing=-.46+.59*flap;
      ctx.beginPath();
      ctx.moveTo(-1,wing+.09);
      ctx.quadraticCurveTo(-.45,wing*.9,-.09,-.04);
      ctx.quadraticCurveTo(.32,wing-.21,1,wing);
      ctx.quadraticCurveTo(.41,wing,.12,.05);
      ctx.lineTo(.26,.12);ctx.lineTo(-.11,.1);
      ctx.quadraticCurveTo(-.37,wing+.1,-1,wing+.09);
      ctx.fill();
      ctx.restore();
    }
  }
  function animate(now){
    if(now-last>32){
      t+=Math.min(now-last,48);
      last=now;
      if(Math.abs(dx-x)+Math.abs(dy-y)>.01){
        x+=(dx-x)*.155;y+=(dy-y)*.155;
        hero.style.setProperty('--x',x.toFixed(2)+'px');
        hero.style.setProperty('--y',y.toFixed(2)+'px');
      }
      if(scroll!==scrollY){
        scroll=scrollY;hero.style.setProperty('--rise',Math.min(scroll,h)+'px');
      }
      paint();
    }
    raf=requestAnimationFrame(animate);
  }
  function change(){
    cancelAnimationFrame(raf);
    if(!visible||document.hidden)return;
    size();
    if(!reduced())raf=requestAnimationFrame(animate);
  }
  if('IntersectionObserver'in window)new IntersectionObserver(([e])=>{visible=e.isIntersecting;change()}).observe(hero);
  if('ResizeObserver'in window)new ResizeObserver(size).observe(hero);
  else addEventListener('resize',size);
  document.addEventListener('visibilitychange',change);
  addEventListener('motionchange',change);
  hero.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse'||reduced())return;
    dx=(e.clientX/w-.5)*20;dy=(e.clientY/h-.5)*9;
  },{passive:true});
  hero.onpointerleave=()=>{dx=dy=0};
  change();
})();
