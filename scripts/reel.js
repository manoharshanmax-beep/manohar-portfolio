// The opener and closer each run for two seconds.
// Project scenes share the middle 20 seconds in the order given in content.js.
const treatments = [
  { background: '#192d46', accent: '#eecf8d', x: .739, y: .41, zoom: 2.38 },
  { background: '#471f1f', accent: '#ffd786', x: .47,  y: .48, zoom: 1.17 },
  { background: '#093248', accent: '#59f0bf', x: .49,  y: .42, zoom: 1.40 },
  { background: '#281a14', accent: '#ff702f', x: .73,  y: .55, zoom: 1.95 }
];

const reelArt = [];
let prep;

function prepareReel() {
  if (prep) return prep;
  const pictures = projects.map(project => project.image);
  pictures.push("assets/back.webp", "assets/middle.webp", "assets/front.webp");
  const loads = pictures.map((src, index) => {
    const img = new Image();
    reelArt[index] = img;
    img.src = file(src);
    return img.decode();
  });
  const fonts = ["700 50px Narrow", "700 48px DM", "italic 80px Book", "23px Mono"];
  prep = Promise.all([...loads, ...fonts.map(font => document.fonts.load(font))]);
  return prep;
}

function paintReel(canvas, time) {
  const c=canvas.getContext('2d',{alpha:false});
  const W=1920,H=1080,s=canvas.width/W;
  const clamp=x=>Math.max(0,Math.min(1,x));
  const out=x=>1-(1-clamp(x))**4;
  const sat=(x,a,b)=>clamp((x-a)/(b-a));
  const t=Math.min(time,23.999);
  const cream='#fffaf0';
  const red='#ff603b';
  c.setTransform(s,0,0,s,0,0);
  c.imageSmoothingEnabled=true;
  function box(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
  function label(txt,x,y,font,col=cream,align='left',spacing=0,max=1800){
    c.font=font;c.textAlign=align;c.fillStyle=col;c.letterSpacing=spacing+'px';c.fillText(txt,x,y,max);c.letterSpacing='0px';
  }
  function frame(img,x,y,w,r=0,shadow=false){
    const h=w*.625;
    c.save();c.translate(x,y);c.rotate(r);
    if(shadow){
      c.shadowBlur=70*s;c.shadowColor='#0007';c.shadowOffsetY=26*s;
      box(-w/2,-h/2,w,h,'#0d1116');
      c.shadowBlur=0;c.shadowColor='transparent';
      c.strokeStyle='#ffffff58';c.lineWidth=2;c.strokeRect(-w/2-1,-h/2-1,w+2,h+2);
    }
    c.drawImage(img,-w/2,-h/2,w,h);
    c.restore();
  }
  function crop(img,z,x,y,r){
    c.save();c.translate(960,540);c.rotate(r);
    const w=1920*z;
    c.drawImage(img,-w*x,-w*.625*y,w,w*.625);c.restore();
  }
  function swipe(dt,col){
    if(dt<0 || dt>.32)return;
    const end=out(dt/.32);
    box(W*end,0,1920,1080,col);
    box(W*end-12,0,12,1080,cream);
  }
  box(0,0,W,H,'#080d12');
  // Opening and closing cards
  if(t<2 || t>=22){
    const start=t<2, dt=start?t:t-22;
    [0,1,2].forEach(i=>{
      const w=1940+dt*(26+i*18);
      c.drawImage(reelArt[projects.length + i],960-w/2,565-w*.2857,w,w*.5714);
    });
    box(0,0,W,H,start?'#06141752':'#07111796');
    label(profile.city.toUpperCase(),80,87,'24px Mono',cream,'left',3);
    label('PORTFOLIO    /    ' + new Date().getFullYear(),1840,87,'24px Mono',cream,'right',3);
    const h=out(dt/.56);
    if(start){
      c.save();
      c.beginPath();c.rect(0,180,1920,490);c.clip();
      label(profile.name.toUpperCase(),960,627+(1-h)*430,'700 445px Narrow',cream,'center',-9);
      c.restore();
      c.globalAlpha=out((dt-.35)/.55);
      label(jobTitle,960,824,'italic 69px Book',cream,'center',-1);
      c.globalAlpha=1;
      box(917,934,86,6,red);
    }else{
      label(profile.name.toUpperCase(),960,483+85*(1-h),'700 255px Narrow',cream,'center',-5);
      label(profile.email,960,641,'700 63px DM',cream,'center',-1);
      label(profile.linkedin.replace('https://', '').replace('www.', ''),960,758,'32px Mono',cream,'center',1);
      box(918,533,84,6,red);
      swipe(dt,cream);
    }
  }else{

    const duration = 20 / projects.length;
    const i = Math.min(projects.length - 1, Math.floor((t - 2) / duration));
    const u = ((t - 2) / duration - i) * 5;
    const project = projects[i];
    const words = project.title.trim().split(" ");
    const second = words.length > 1 ? words.pop() : "";
    const first = words.join(" ");
    const domain = project.url.replace("https://", "").replace("www.", "").split("/")[0];
    const pic = reelArt[i];
    const { background, accent, x, y, zoom } = treatments[i % treatments.length];
    const grade=c.createLinearGradient(0,0,1850,1090);
    grade.addColorStop(0,background);grade.addColorStop(1,'#080c10');
    box(0,0,W,H,grade);
    const phase=i%2?1:-1;
    // Title, close-up and complete website view
    if(u<1.75){
      const h=out(u/.83);
      c.save();c.globalAlpha=.15;
      for(let j=0;j<5;j++){
        c.strokeStyle=accent;c.lineWidth=1.5;c.beginPath();
        c.arc(1410,520,640+j*75-40*u,0,Math.PI*2);c.stroke();
      }
      c.restore();
      frame(pic,1540-54*u+750*(1-h),545,1170+u*60,phase*(.12-u*.038),true);
      label(number(i + 1) + '   /   ' + number(projects.length),90,104,'27px Mono',accent,'left',3);
      const size = Math.min(187, 1550 / Math.max(first.length, second.length, 1)), base=second?476:562;
      c.save();c.beginPath();c.rect(0,226,833,555);c.clip();
      label(first.toUpperCase(),80,base+(1-h)*160,'700 '+size+'px Narrow',cream,'left',-2,790);
      if(second)label(second.toUpperCase(),80,base+size*.88+(1-out((u-.10)/.8))*190,'700 '+size+'px Narrow',cream,'left',-2,790);
      c.restore();
      box(90,745,72*h,5,accent);
      label(project.category,90,835,'italic 47px Book',cream,'left',0,800);
      label(profile.name.toUpperCase() + '     /     ' + profile.role.toUpperCase(),90,1006,'21px Mono',cream,'left',4);
      swipe(u,accent);
    }else if(u<2.75){
      const v=u-1.75;
      crop(pic,zoom - .07 * v,x+.005*(1-v),y+.008*v,phase*.023*(v-1));
      if(v<.14)box(0,0,W,H,'rgba(255,251,244,'+(.45*(1-v/.14))+')');
    }else{
      const v=u-2.75;
      c.save();c.globalAlpha=.12;crop(pic,1.6,.5,.5,phase*.07);c.restore();
      const h=out(v/.66);
      const w=1410+470*(1-h)-42*v;
      frame(pic,960,503,w,0,true);
      label(domain,960,1024+100*(1-h),'30px Mono',cream,'center',1.3);
      for(let j=0;j<projects.length;j++)box(66,540 - 22*projects.length + j*44,4,31,j===i?accent:'#ffffff4a');
      label(number(i + 1),1854,545,'32px Mono',cream,'right');
    }
  }
}
