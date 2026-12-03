(function(){
/* ============ ENGINE — content is in media.js ============ */
const {me:ME, links:LINKS, reel:REEL, projects:PROJECTS} = window.PORTFOLIO;
const RHYTHM = ["s12","s7","s5","s12","s5","s7"];

/* ============ HELPERS ============ */
const root = document.getElementById("pf");
const PREVIEW = true; // single page, views switch by #hash
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = s => String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const go = id => id==="home" ? "#" : "#"+id;
const isGen = f => /^gen:/.test(f||"");
const isVid = f => /\.(mp4|webm|mov)(\?|$)/i.test(f||"");
const isUrl = f => /^(https?:)?\/\//.test(f||"") || /^\/|^assets\//.test(f||"");
const srcset = f => /\.webp$/i.test(f) && /^assets\//.test(f) ? ` srcset="${esc(f.replace(/\.webp$/i,"-480.webp"))} 480w, ${esc(f.replace(/\.webp$/i,"-960.webp"))} 960w, ${esc(f)} 1920w" sizes="(max-width:860px) 100vw, 60vw"` : "";
function fill(file, auto, dark, poster){
  if (isGen(file)) { const [,mode,v] = file.split(":"); return `<canvas data-gen="${esc(mode)}" data-v="${esc(v||1)}" data-dark="${dark?1:""}" aria-hidden="true"></canvas>`; }
  if (!isUrl(file)) return `<span class="ph">${esc(file||"")}</span>`;
  return isVid(file) ? `<video src="${esc(file)}" muted loop playsinline ${auto?"autoplay":""} preload="${auto?"metadata":"none"}"${poster&&isUrl(poster)?` poster="${esc(poster)}"`:""}></video>`
                     : `<img src="${esc(file)}"${srcset(file)} alt="" loading="lazy" decoding="async">`;
}
const media = (f,r,dark) => `<div class="media ${r}${dark?" dark":""}">${fill(f,true,dark)}</div>`;

/* ============ VIEWS ============ */
function bar(cur){
  return `<header class="bar"><div class="wrap">
    <div class="who"><a href="${go("home")}" data-nav="home"><b>${esc(ME.name)}</b></a><span class="m">${esc(ME.role)}</span></div>
    <nav class="tabs" aria-label="Pages">
      <a href="${go("home")}" data-nav="home" ${cur==="home"?'aria-current="page"':""}>Work</a>
      <a href="${go("reel")}" data-nav="reel" ${cur==="reel"?'aria-current="page"':""}>Showreel</a></nav>
    <div class="contacts">${LINKS.map(([n,u])=>`<a class="u" href="${u}" target="_blank" rel="noopener">${n}</a>`).join("")}
      <span class="mail u" id="pf-mail" title="Copy">${esc(ME.mail)}</span></div></div></header>`;
}
function work(){
  const cls = PROJECTS.map((p,i)=>RHYTHM[i%RHYTHM.length]);
  const last = cls.length-1; if (cls[last]!=="s12" && (last===0 || cls[last-1]==="s12")) cls[last]="s12";
  return bar("home") + `<main class="wrap"><div class="grid">${PROJECTS.map((p,i)=>`
    <a class="tile ${cls[i]}" href="${go(p.id)}" data-nav="${p.id}"><div class="pic${p.dark?" dark":""}">${fill(p.cover,false,p.dark,p.poster)}</div>
      <div class="cap"><span>${esc(p.t)}</span><span>${esc(p.k)}, ${esc(p.y)}</span></div></a>`).join("")}</div></main>`;
}
/* pick the smallest encode that is still sharp on this screen; small one on slow or data-saving connections */
function reelSource(){
  const list = REEL.sources.filter(s=>isUrl(s.src)).sort((a,b)=>a.w-b.w); if (!list.length) return [];
  const c = navigator.connection || {};
  if (c.saveData || /(^|-)2g|3g/.test(c.effectiveType||"")) return list;
  const need = Math.min(innerWidth, 1680) * Math.min(2, devicePixelRatio||1) * .9;
  const i = list.findIndex(s=>s.w>=need); const k = i<0 ? list.length-1 : i;
  return [list[k], ...list.slice(0,k).reverse()];   // first choice, then smaller ones as fallbacks
}
function reel(){
  const src = reelSource();
  const player = src.length
    ? `<video id="pf-reel" playsinline muted autoplay loop controls preload="auto" ${isUrl(REEL.poster)?`poster="${esc(REEL.poster)}"`:""}></video>`
    : `<span class="ph">showreel_2026 · 1280 / 1920 / 2560 px</span>`;
  return bar("reel") + `<main class="wrap reel"><div class="pic">${player}</div>
    <div class="meta"><span>Showreel ${esc(REEL.year)}</span><span class="m">${esc(src.length?REEL.note:"20 s cut goes here")}</span></div></main>`;
}
function casePage(p){
  const nx = PROJECTS[(PROJECTS.indexOf(p)+1)%PROJECTS.length], d = !!p.dark;
  const ch = p.chapters || [{h:"Process",p:"Case in progress.",a:"process_01.mp4",b:"process_02.jpg"}];
  const st = p.stills || ["still_01.jpg","still_02.jpg","still_03.jpg","still_04.jpg"];
  return bar("") + `<main class="wrap">
    <div class="case-top"><h1>${esc(p.t)}</h1><span class="m">${esc(p.k)}, ${esc(p.y)}</span></div>
    <div class="mod">${media(p.cover,"r239",d)}</div>
    <div class="mod text"><span class="k">About</span><div class="v">${(p.about||["Case in progress."]).map(x=>`<p>${esc(x)}</p>`).join("")}</div></div>
    ${ch.map((c,i)=>`<div class="mod text"><span class="k">${esc(c.h)}</span><div class="v"><p>${esc(c.p)}</p></div></div>
      <div class="mod row">${i%2?`<div class="b">${media(c.a,"r45",d)}</div><div class="a">${media(c.b,"r169",d)}</div>`
                                 :`<div class="a">${media(c.a,"r169",d)}</div><div class="b">${media(c.b,"r45",d)}</div>`}</div>`).join("")}
    <div class="mod row">${st.map(s=>`<div class="c">${media(s,"r11",d)}</div>`).join("")}</div>
    <dl class="mod facts"><div><dt>Role</dt><dd>${esc(p.role||"—")}</dd></div><div><dt>Tools</dt><dd>${esc(p.tools||"—")}</dd></div>
      <div><dt>Year</dt><dd>${esc(p.y)}</dd></div><div><dt>Client</dt><dd>${esc(p.client||"—")}</dd></div></dl>
    <a class="mod next" href="${go(nx.id)}" data-nav="${nx.id}"><span class="m">Next</span><span class="u">${esc(nx.t)} →</span></a></main>`;
}

/* ============ RENDER ============ */
function render(){
  const page = PREVIEW ? (location.hash.slice(1)||"home") : root.dataset.page;
  const p = PROJECTS.find(x=>x.id===page);
  root.innerHTML = p ? casePage(p) : page==="reel" ? reel() : work();
  const mail = root.querySelector("#pf-mail");
  mail.addEventListener("click",()=>{ const done=()=>{ mail.dataset.done=""; setTimeout(()=>delete mail.dataset.done,1400); };
    const sel=()=>{ const r=document.createRange(); r.selectNodeContents(mail); const s=getSelection(); s.removeAllRanges(); s.addRange(r); };
    try{ navigator.clipboard.writeText(mail.textContent).then(done,sel); }catch(e){ sel(); } });
  root.querySelectorAll(".tile").forEach(t=>{ const v=t.querySelector("video"); if (!v) return;
    t.addEventListener("mouseenter",()=>v.play().catch(()=>{})); t.addEventListener("mouseleave",()=>v.pause()); });
  const rv = root.querySelector("#pf-reel");
  if (rv){ const list = reelSource(); let k = 0;
    const next = () => { if (k < list.length){ rv.src = list[k++].src; rv.play().catch(()=>{}); } };
    rv.addEventListener("error", next); next(); }
  if (PREVIEW) root.querySelectorAll('[data-nav="home"]').forEach(a=>a.addEventListener("click",e=>{
    e.preventDefault(); history.replaceState(null,"",location.pathname+location.search); render(); scrollTo(0,0); }));
  GEN.mount();
}
if (PREVIEW) addEventListener("hashchange",()=>{ render(); scrollTo(0,0); });

/* ============ GENERATIVE ============
   Every canvas with data-gen draws one mode. Only canvases on screen are animated. */
const GEN = (()=>{
  const FONT = '500 10px "Schibsted Grotesk",Helvetica,Arial,sans-serif';
  const rnd = seed => () => (seed = (seed*16807) % 2147483647) / 2147483647;
  const PTS = (()=>{ const r=rnd(7), a=[];
    for (let layer=0; layer<3; layer++){ const k=5+layer*2, R=1-layer*.26, lift=layer*.22;
      for (let i=0;i<1700;i++){ const th=r()*Math.PI*2, q=Math.sqrt(r()), rr=q*R*(.25+.75*Math.abs(Math.cos(k*th/2)));
        a.push([rr*Math.cos(th),(rr*rr)*.9-.35+lift*.6-layer*.05,rr*Math.sin(th),layer]); } }
    for (let i=0;i<500;i++){ const t=r(); a.push([(r()-.5)*.03,-.35-t*1.1,(r()-.5)*.03,3]); }
    return a; })();
  const pad = n => String(Math.floor(Math.abs(n))).padStart(3,"0");

  const M = {
    flower(c,W,H,t,v){ const s=Math.min(W,H), a=t*.3+v, ca=Math.cos(a), sa=Math.sin(a), tilt=.42+(v-1)*.18, ct=Math.cos(tilt), st=Math.sin(tilt);
      const br=1+Math.sin(t*1.3)*.02, k=s*(v>1?.55:.36), cy=H*(v>1?.42:.5);
      for (const [x0,y0,z0,l] of PTS){ const x=x0*ca-z0*sa, z=x0*sa+z0*ca, y=y0*br, yy=y*ct-z*st, zz=y*st+z*ct, p=2.6/(2.6+zz);
        c.globalAlpha = l===3?.45:(.3+.6*(1-(zz+1)/2)); const d=l===3?1:(zz<0?1.5:1.1); c.fillRect(W/2+x*p*k,cy-yy*p*k,d,d); } },
    waves(c,W,H,t,v){ const s=Math.min(W,H), n=26+v*4;
      for (let i=0;i<n;i++){ c.globalAlpha=.18+.5*(i%3===0); c.beginPath();
        for (let x=0;x<=W;x+=8){ const y=H*(i+1)/(n+1)+Math.sin(x*.011+t*.8+i*.35)*s*.045*Math.sin(t*.2+i*.1+v); x?c.lineTo(x,y):c.moveTo(x,y); } c.stroke(); } },
    columns(c,W,H,t){ const n=12, w=W/n; c.globalAlpha=.85;
      for (let i=0;i<n;i++){ const h=(.18+.6*(.5+.5*Math.sin(t*1.1+i*.55)))*H;
        for (let y=H-h;y<H;y+=4) for (let x=i*w+4;x<(i+1)*w-4;x+=4){ if (((x*7+y*13)>>2)%3===0) c.fillRect(x,y,1.4,1.4); } } },
    bars(c,W,H,t){ const cols=4, g=10, bw=(W*.76-g*(cols-1))/cols, hov=Math.floor((t*.6)%cols);
      for (let i=0;i<cols;i++){ const x=W*.12+i*(bw+g), y=H*.2, h=H*.6; c.globalAlpha=i===hov?.9:.3;
        if (i===hov) c.fillRect(x,y,bw,h*.06); c.strokeRect(x+.5,y+.5,bw,h);
        for (let q=0;q<5;q++) c.fillRect(x+12,y+h*.18+q*12,bw*(.3+((i+q)%3)*.15),2); } },

    orbit(c,W,H,t,v){ const cx=W*(v%2?.5:.42), cy=H/2, s=Math.min(W,H), R0=s*.06, step=s*.045, n=10;
      c.globalAlpha=.12; c.beginPath(); c.moveTo(0,cy); c.lineTo(W,cy); c.moveTo(cx,0); c.lineTo(cx,H); c.stroke();
      for (let r=0;r<n;r++){ const R=R0+r*step, main=r===4, dir=r%2?1:-1, sp=.12+((r*7+v*3)%5)*.06, a0=t*sp*dir+r*1.7+v;
        c.globalAlpha = main?.95:(r%3===0?.5:.22); c.lineWidth = main?1.5:1;
        const span = Math.PI*(.35+((r*37+v*11)%13)/10); c.beginPath(); c.arc(cx,cy,R,a0,a0+span); c.stroke();
        const every = main?48:24; for (let q=0;q<every;q++){ if (!main && q%2) continue; const g=q/every*Math.PI*2+a0*.25, long=q%4===0;
          c.beginPath(); c.moveTo(cx+Math.cos(g)*(R+2),cy+Math.sin(g)*(R+2)); c.lineTo(cx+Math.cos(g)*(R+(long?9:5)),cy+Math.sin(g)*(R+(long?9:5))); c.stroke(); } }
      c.lineWidth=1; const g=t*.5+v, Rm=R0+4*step; c.globalAlpha=1; c.fillRect(cx+Math.cos(g)*Rm-3,cy+Math.sin(g)*Rm-3,6,6);
      c.globalAlpha=.4; c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx+Math.cos(g)*Rm,cy+Math.sin(g)*Rm); c.stroke();
      c.globalAlpha=.9; c.font=FONT; const az=((g*180/Math.PI)%360+360)%360;
      let lx=cx+R0+n*step+14; if (lx+70>W){ lx=14; } const ly = lx===14 ? 22 : cy-6;
      c.fillText("AZ "+pad(az)+"."+Math.floor(az*10)%10, lx, ly); c.globalAlpha=.5;
      c.fillText("RNG "+(Rm/s*100).toFixed(1), lx, ly+14); c.fillText("T+"+t.toFixed(2), 14, H-14); },
    macro(c,W,H,t,v){ const cx=W*(v%2?-.15:1.15), cy=H*(v%3?1.25:.5), s=Math.max(W,H);
      for (let r=0;r<7;r++){ const R=s*(.45+r*.08), dir=r%2?1:-1, a0=t*.05*dir*(1+r*.3)+r+v;
        c.globalAlpha = r===2?.9:.3; c.beginPath(); c.arc(cx,cy,R,a0,a0+Math.PI*1.4); c.stroke();
        const ticks=180; for (let q=0;q<ticks;q++){ const g=a0+q/ticks*Math.PI*2, L=q%10===0?16:q%5===0?9:4;
          c.beginPath(); c.moveTo(cx+Math.cos(g)*R,cy+Math.sin(g)*R); c.lineTo(cx+Math.cos(g)*(R+L),cy+Math.sin(g)*(R+L)); c.stroke();
          if (r===2 && q%10===0){ const x=cx+Math.cos(g)*(R+26), y=cy+Math.sin(g)*(R+26); if (x>0&&x<W&&y>0&&y<H){ c.globalAlpha=.7; c.font=FONT; c.fillText(pad(q*2),x-8,y+3); c.globalAlpha=.9; } } } } },
    scan(c,W,H,t,v){ const cx=W/2, cy=H/2, R=Math.min(W,H)*.42, g=t*.9+v, r=rnd(31+v);
      c.globalAlpha=.25; for (let i=1;i<=4;i++){ c.beginPath(); c.arc(cx,cy,R*i/4,0,Math.PI*2); c.stroke(); }
      for (let i=0;i<12;i++){ const a=i/12*Math.PI*2; c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx+Math.cos(a)*R,cy+Math.sin(a)*R); c.stroke(); }
      for (let i=0;i<40;i++){ const a=-g+i*.012; c.globalAlpha=.5*(1-i/40); c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx+Math.cos(a)*R,cy+Math.sin(a)*R); c.stroke(); }
      c.font=FONT; for (let i=0;i<14;i++){ const a=r()*Math.PI*2, d=(.15+r()*.8)*R, age=((g-a)%(Math.PI*2)+Math.PI*2)%(Math.PI*2);
        c.globalAlpha=Math.max(0,1-age/4); const x=cx+Math.cos(a)*d, y=cy+Math.sin(a)*d; c.fillRect(x-2,y-2,4,4);
        if (i%4===0){ c.fillText("T"+String(i).padStart(2,"0"),x+6,y-4); } } },
    signal(c,W,H,t,v){ const L=W*.06, Rr=W*.94, T=H*.18, B=H*.82, mid=(T+B)/2;
      c.globalAlpha=.12; for (let i=0;i<=10;i++){ const x=L+(Rr-L)*i/10; c.beginPath(); c.moveTo(x,T); c.lineTo(x,B); c.stroke(); }
      for (let i=0;i<=6;i++){ const y=T+(B-T)*i/6; c.beginPath(); c.moveTo(L,y); c.lineTo(Rr,y); c.stroke(); }
      for (let k=0;k<3;k++){ c.globalAlpha=k===0?.95:.45; const amp=(B-T)*(.32-k*.08), f=(.012+k*.009)*(1+(v-1)*.15);
        if (k===0){ c.beginPath(); for (let x=L;x<=Rr;x+=2){ const y=mid+Math.sin(x*f+t*2.2)*amp*Math.sin(x*.0021+t*.4)+Math.sin(x*.07+t*5)*3; x===L?c.moveTo(x,y):c.lineTo(x,y); } c.stroke(); }
        else for (let x=L;x<=Rr;x+=5){ const y=mid+Math.sin(x*f-t*(1.4+k)+k)*amp; c.fillRect(x,y,1.5,1.5); } }
      const sx=L+((t*90)%(Rr-L)); c.globalAlpha=.5; c.beginPath(); c.moveTo(sx,T); c.lineTo(sx,B); c.stroke();
      c.globalAlpha=.8; c.font=FONT; c.fillText("CH1 "+(Math.sin(t*2.2)*4.8).toFixed(2)+" V",L,T-10); c.globalAlpha=.45;
      c.fillText("CH2",L+110,T-10); c.fillText("CH3",L+150,T-10); c.fillText(((t*1000)%10000|0)+" MS",Rr-56,B+18); },
    spectrum(c,W,H,t,v){ const n=48, L=W*.06, w=(W*.88)/n, B=H*.8, top=H*.2; this.pk=this.pk||{}; const key=v, pk=this.pk[key]=this.pk[key]||new Array(n).fill(0);
      c.globalAlpha=.12; c.beginPath(); c.moveTo(L,B); c.lineTo(L+w*n,B); c.stroke();
      for (let i=0;i<n;i++){ const e=Math.abs(Math.sin(i*.37+t*1.7+v)*Math.sin(i*.11-t*.9))*(1-i/n*.6), h=(B-top)*e;
        pk[i]=Math.max(pk[i]-.004, e); c.globalAlpha=.85;
        for (let y=B-h;y<B;y+=3) c.fillRect(L+i*w+1,y,w-3,1.5);
        c.globalAlpha=.5; c.fillRect(L+i*w+1,B-(B-top)*pk[i]-2,w-3,1.5); }
      c.globalAlpha=.6; c.font=FONT; ["20","200","2K","20K"].forEach((s,i)=>c.fillText(s,L+i*(w*n/3)-(i===3?20:0),B+18)); },
    ground(c,W,H,t,v){ const hz=H*(v%2?.38:.46), cx=W/2, r=rnd(5+v);
      c.globalAlpha=.6; c.beginPath(); c.moveTo(0,hz); c.lineTo(W,hz); c.stroke();
      for (let i=-14;i<=14;i++){ c.globalAlpha=.25; c.beginPath(); c.moveTo(cx+i*W*.012,hz); c.lineTo(cx+i*W*.16,H); c.stroke(); }
      const sp=(t*.35)%1; for (let k=0;k<14;k++){ const z=(k+sp)/14, y=hz+(H-hz)*Math.pow(z,2.2); c.globalAlpha=.08+.4*z; c.beginPath(); c.moveTo(0,y); c.lineTo(W,y); c.stroke(); }
      c.font=FONT; for (let i=0;i<6;i++){ const lane=(r()-.5)*1.6, z=((r()+t*.08*(1+i%3))%1), y=hz+(H-hz)*Math.pow(z,2.2), x=cx+lane*W*.16*Math.pow(z,2.2)*6.2*.16*6;
        c.globalAlpha=.3+.7*z; const s=3+z*6; c.strokeRect(x-s,y-s,s*2,s*2); if (z>.5) c.fillText("D "+((1-z)*400|0)+"M",x+s+5,y+3); }
      c.globalAlpha=.5; for (let i=0;i<5;i++){ const x=W*.08+i*W*.21; c.beginPath(); c.moveTo(x,H*.08); c.lineTo(x,H*.08+6); c.stroke(); }
      c.globalAlpha=.7; c.fillText("HDG "+pad((t*6+v*40)%360),W*.08,H*.08+20); },
    montage(c,W,H,t){ const order=["flower","orbit","signal","waves","scan","spectrum","ground","macro","columns"];
      const i=Math.floor(t/1.4)%order.length; M[order[i]].call(M,c,W,H,t,1+(Math.floor(t/1.4/order.length)%3));
      c.globalAlpha=.7; c.font=FONT; c.textAlign="right"; c.fillText(String(i+1).padStart(2,"0")+" / "+String(order.length).padStart(2,"0"),W-16,22); c.textAlign="left"; }
  };

  let list=[], raf=0, io=null; const t0=performance.now();
  function draw(cv,t){
    const dpr=Math.min(2,devicePixelRatio||1), W=cv.clientWidth, H=cv.clientHeight; if (!W||!H) return;
    if (cv.width!==Math.round(W*dpr)){ cv.width=Math.round(W*dpr); cv.height=Math.round(H*dpr); }
    const c=cv.getContext("2d"), col=cv.dataset.dark?"#F5F5F2":"#111110";
    c.setTransform(dpr,0,0,dpr,0,0); c.clearRect(0,0,W,H); c.fillStyle=col; c.strokeStyle=col; c.lineWidth=1; c.globalAlpha=1;
    (M[cv.dataset.gen]||M.waves).call(M,c,W,H,t,+cv.dataset.v||1); c.globalAlpha=1;
  }
  function loop(){ const t=(performance.now()-t0)/1000; for (const cv of list) if (cv._on) draw(cv,t); raf=requestAnimationFrame(loop); }
  function mount(){
    cancelAnimationFrame(raf); io&&io.disconnect();
    list=[...root.querySelectorAll("canvas[data-gen]")];
    if (reduce){ list.forEach(cv=>draw(cv,3.2)); return; }
    io=new IntersectionObserver(es=>es.forEach(e=>e.target._on=e.isIntersecting),{rootMargin:"120px"});
    list.forEach(cv=>{ cv._on=false; io.observe(cv); draw(cv,0); });
    loop();
  }
  addEventListener("resize",()=>{ if (reduce) list.forEach(cv=>draw(cv,3.2)); });
  return {mount};
})();

render();
})();
