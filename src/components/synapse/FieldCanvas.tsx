import { useEffect, useRef } from "react";
import { ORDER, useEngine } from "./engine";

/* FIELD — WebGL: night sky + the living neural core */
const VS = "attribute vec2 p; void main(){ gl_Position = vec4(p,0.,1.); }";
const FS = [
  "precision highp float;",
  "uniform vec2 uRes; uniform float uTime; uniform vec2 uCore; uniform float uR; uniform float uScroll; uniform float uCharge;",
  "float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }",
  "float n(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),u.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),u.x), u.y); }",
  "float fbm(vec2 p){ float v=0., a=.5; mat2 m=mat2(1.6,1.2,-1.2,1.6); for(int i=0;i<4;i++){ v+=a*n(p); p=m*p; a*=.5; } return v; }",
  "vec3 film(float x){ vec3 pearl=vec3(.93,.94,.95), ice=vec3(.76,.85,.94), steel=vec3(.66,.66,.84), lav=vec3(.86,.78,.86); float k=fract(x);",
  "  vec3 c=mix(pearl,ice,smoothstep(0.,.35,k)); c=mix(c,steel,smoothstep(.35,.65,k)); c=mix(c,lav,smoothstep(.65,.85,k)); return mix(c,pearl,smoothstep(.85,1.,k)); }",
  "void main(){",
  "  vec2 p=gl_FragCoord.xy; vec2 uv=p/uRes.y; float t=uTime;",
  "  vec2 q=vec2(fbm(uv*1.3+vec2(0.,t*.015)), fbm(uv*1.3+vec2(5.2,-t*.012)));",
  "  float r=fbm(uv*1.7+q*2.2+vec2(t*.02,0.));",
  "  vec3 col=mix(vec3(.035,.043,.055), vec3(.065,.075,.09), smoothstep(.2,.9,r));",
  "  float smoke=smoothstep(.55,.95, fbm(uv*2.4+q*3.0-vec2(t*.03,t*.01)));",
  "  col+=film(r*1.4+t*.01)*smoke*.045;",
  "  vec2 c=(p-uCore)/uR; float d=length(c); float a=atan(c.y,c.x);",
  "  float warp=fbm(c*1.6+vec2(t*.08,-t*.06));",
  "  float sw=a*5.+log(d+.03)*2.6-t*.22+warp*2.4;",
  "  float fib=pow(.5+.5*sin(sw*5.),3.); float arms=.5+.5*sin(sw); float breath=.5+.5*sin(t*.62);",
  "  float body=exp(-d*d*1.5)*smoothstep(0.,.06,d);",
  "  float ripple=.5+.5*sin(d*26.-t*2.2+warp*4.);",
  "  vec3 irid=film(d*.9+warp*.8+sin(a)*.08+t*.03);",
  "  float bloom=body*(.38+.7*fib*arms+.2*ripple);",
  "  col+=irid*bloom*(.6+.2*breath)*(1.+uCharge*.4);",
  "  col+=vec3(1.,.97,.96)*(exp(-d*d*34.)*.75+exp(-d*6.)*.12*(.8+.4*breath));",
  "  col+=irid*exp(-d*1.7)*.08;",
  "  float glint=step(.9965, h(floor(p*.8)+floor(t*6.)*.13))*exp(-d*1.3); col+=vec3(1.)*glint*1.4;",
  "  float v=smoothstep(1.45,.25,length((p-.5*uRes)/uRes.y)); col*=mix(.55,1.,v); col*=mix(1.,.82,uScroll);",
  "  col+=(h(p+t)-.5)*.018; gl_FragColor=vec4(col,1.);",
  "}",
].join("\n");

/** The living neural core behind the page. Without WebGL the canvas keeps its quiet CSS backdrop. */
export const FieldCanvas = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  const engine = useEngine();

  useEffect(() => {
    const field = ref.current;
    const gl = field?.getContext("webgl", { antialias: false, premultipliedAlpha: false });
    if (!field || !gl) return;
    const lose = gl.getExtension("WEBGL_lose_context");
    let off = () => {};

    // Builds the shader on the current context; runs again whenever the browser hands the context back.
    const start = () => {
      off();
      const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
      const prog = gl.createProgram();
      if (!prog) return;
      gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
      gl.useProgram(prog);
      const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      const u = (n: string) => gl.getUniformLocation(prog, n);
      const uRes = u("uRes"), uTime = u("uTime"), uCore = u("uCore"), uR = u("uR"), uScroll = u("uScroll"), uCharge = u("uCharge");
      gl.viewport(0, 0, field.width, field.height);

      const stop = engine.subscribe((f) => {
        if (gl.isContextLost()) return;
        const s = f.fieldScale;
        const w = Math.round(f.W * s), h = Math.round(f.H * s);
        if (field.width !== w || field.height !== h) { field.width = w; field.height = h; gl.viewport(0, 0, w, h); }
        gl.uniform2f(uRes, w, h); gl.uniform1f(uTime, f.t);
        gl.uniform2f(uCore, f.core.x * s, (f.H - f.core.y) * s); gl.uniform1f(uR, f.core.r * s);
        gl.uniform1f(uScroll, Math.min(1, f.scrollY / f.H));
        gl.uniform1f(uCharge, f.charge);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }, ORDER.field);
      off = () => { stop(); off = () => {}; };
    };

    // The core light must survive a dropped graphics context (tab sleep, GPU reset, a live code update).
    const onLost = (e: Event) => { e.preventDefault(); off(); };
    const onRestored = () => start();
    field.addEventListener("webglcontextlost", onLost);
    field.addEventListener("webglcontextrestored", onRestored);

    if (gl.isContextLost()) lose?.restoreContext();
    else start();

    return () => {
      off();
      field.removeEventListener("webglcontextlost", onLost);
      field.removeEventListener("webglcontextrestored", onRestored);
    };
  }, [engine]);

  return <canvas ref={ref} className="field" aria-hidden="true" />;
};
