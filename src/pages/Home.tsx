import { useEffect, useRef } from "react";
import "./LivingHome.css";

function OpticalSphere() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const ctx = el.getContext("2d");
    if (!ctx) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const colors = ["255,48,68","67,64,255","30,220,255","255,190,65","175,66,255"];
    const draw = (ms: number) => {
      const t = motion.matches ? 1.8 : ms * .00045;
      const size = Math.min(900, Math.max(320, Math.round(el.clientWidth * Math.min(devicePixelRatio, 2))));
      if (el.width !== size || el.height !== size) { el.width = size; el.height = size; }
      ctx.setTransform(size/600,0,0,size/600,0,0);
      ctx.clearRect(0,0,600,600);
      const x=300,y=300,r=205;
      const halo=ctx.createRadialGradient(x,y,145,x,y,285);
      halo.addColorStop(0,"rgba(40,45,180,.12)"); halo.addColorStop(.42,"rgba(70,50,220,.17)"); halo.addColorStop(1,"rgba(0,0,0,0)");
      ctx.fillStyle=halo;ctx.fillRect(0,0,600,600);
      ctx.save();
      ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.clip();
      const body=ctx.createRadialGradient(260,220,10,x,y,r);
      body.addColorStop(0,"#171529");body.addColorStop(.7,"#101025");body.addColorStop(1,"#08091b");
      ctx.fillStyle=body;ctx.fillRect(80,80,440,440);
      ctx.globalCompositeOperation="lighter";
      colors.forEach((color,i)=>{
        const phase=t*(.7+i*.12)+i*1.24;
        const wave=(u:number)=> y+Math.sin(u*2.7+phase)*(65+i*5)*Math.sqrt(Math.max(0,1-u*u)) + Math.sin(phase*.6)*28;
        const path=()=>{ctx.beginPath();for(let j=0;j<=160;j++){const u=j/80-1;const px=x+u*r;const py=wave(u);if(j===0)ctx.moveTo(px,py);else ctx.lineTo(px,py);}};
        // Broad luminous sheets fading away from the moving wave crest.
        for(let k=22;k>=1;k--){
          ctx.beginPath();
          for(let j=0;j<=120;j++){const u=j/60-1;const px=x+u*r;const py=wave(u)+k*3*Math.sqrt(Math.max(0,1-u*u));if(j===0)ctx.moveTo(px,py);else ctx.lineTo(px,py);}
          ctx.strokeStyle="rgba("+color+","+(0.045*(1-k/24))+")";ctx.lineWidth=7;ctx.stroke();
        }
        path();ctx.strokeStyle="rgba("+color+",.20)";ctx.lineWidth=34;ctx.shadowColor="rgb("+color+")";ctx.shadowBlur=24*size/600;ctx.stroke();
        path();ctx.strokeStyle="rgba("+color+",.55)";ctx.lineWidth=12;ctx.stroke();
        path();ctx.strokeStyle="rgba("+color+",.85)";ctx.lineWidth=3;ctx.stroke();
        ctx.shadowBlur=0;
      });
      ctx.restore();
      ctx.save();ctx.globalCompositeOperation="lighter";
      colors.forEach((color,i)=>{
        const a=t*.32+i*1.26;
        ctx.beginPath();ctx.arc(x,y,r-2+i*.65,a,a+2.35);
        ctx.strokeStyle="rgba("+color+",.34)";ctx.lineWidth=5;ctx.shadowColor="rgb("+color+")";ctx.shadowBlur=15*size/600;ctx.stroke();
      });
      ctx.restore();
      if (!motion.matches) frame=requestAnimationFrame(draw);
    };
    frame=requestAnimationFrame(draw);
    return ()=>cancelAnimationFrame(frame);
  },[]);
  return <canvas ref={canvas} className="optical-sphere-canvas" aria-hidden="true" style={{width:"100%",maxWidth:600,aspectRatio:"1",display:"block"}} />;
}


export default function Home() {
  return (
    <main className="living-home">
      <header className="living-header"><a href="#origin">mindsphere<span>®</span></a><a href="#spectrum" aria-label="Explore Mindsphere">Explore ↘</a></header>
      <section id="origin" className="living-origin">
        <div className="living-fabric" aria-hidden="true"><i/><i/><i/></div>
        <div className="living-origin-copy"><h1>mindsphere.</h1><p>Humanity, evolving.</p></div>
        <a className="living-scroll" href="#spectrum" aria-label="Scroll to sphere">↓</a>
      </section>
      <section id="spectrum" className="living-spectrum">
        <div className="living-spectrum-caption">01 / Spectrum</div>
        <OpticalSphere />
        <div className="living-spectrum-caption bottom">In continuous becoming.</div>
      </section>
      <section className="living-materials" aria-label="Glass and light studies">
        <div className="living-panel living-blue"><div className="living-glass living-large"><span>Clarity</span><svg viewBox="0 0 240 110" aria-hidden="true"><path d="M0 85 C55 85 70 18 120 18 S185 85 240 85" fill="none" stroke="currentColor" strokeWidth="1.2"/><circle cx="120" cy="18" r="6" fill="none" stroke="currentColor"/><path d="M120 24V100" stroke="currentColor" strokeDasharray="2 5" opacity=".5"/></svg><div className="living-dots">· · · ● · · ·</div></div><div className="living-glass-row"><div className="living-glass living-pink">Awareness</div><div className="living-glass living-cyan">Agency</div></div></div>
        <div className="living-panel living-warm"><div className="living-glass living-lens" aria-hidden="true"/><div className="living-glass living-pill">Adapt.</div></div>
      </section>
      <section className="living-finale"><div className="living-fabric" aria-hidden="true"><i/><i/><i/></div><h2>Become.</h2><a href="#origin" className="living-glass living-return">Back to origin ↑</a></section>
      <footer className="living-footer">mindsphere.studio</footer>
    </main>
  );
}
