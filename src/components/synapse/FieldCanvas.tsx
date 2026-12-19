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
  "vec3 film(float x){ return mix(vec3(.84,.88,.91),vec3(.70,.79,.86),.5+.5*sin(x*2.)); }",
  "void main(){",
  "  vec2 p=gl_FragCoord.xy; vec2 uv=p/uRes.y; float t=uTime;",
  "  vec2 q=vec2(fbm(uv*1.3+vec2(0.,t*.015)), fbm(uv*1.3+vec2(5.2,-t*.012)));",
  "  float r=fbm(uv*1.7+q*2.2+vec2(t*.02,0.));",
  "  vec3 col=mix(vec3(.035,.043,.055), vec3(.065,.075,.09), smoothstep(.2,.9,r));",
  "  float smoke=smoothstep(.55,.95, fbm(uv*2.4+q*3.0-vec2(t*.03,t*.01)));",
  "  col+=film(r*1.4+t*.01)*smoke*.045;",
  "  vec2 c=(p-uCore)/uR; float d=length(c); float a=atan(c.y,c.x);",
  // Broad, slow folds instead of a spinning hotspot or glitter.
  "  float warp=fbm(c*.9+vec2(t*.012,-t*.009));",
  "  float fold=pow(.5+.5*sin(c.x*3.4+c.y*2.2+warp*3.2-t*.035),3.);",
  "  float body=exp(-d*d*.6);",
  "  vec3 irid=film(d*.45+warp*.3);",
  "  col+=irid*body*(.025+.13*fold);",
  "  float v=smoothstep(1.45,.25,length((p-.5*uRes)/uRes.y)); col*=mix(.55,1.,v); col*=mix(1.,.82,uScroll);",
  "  col+=(h(p)-.5)*.003; gl_FragColor=vec4(col,1.);",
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
    const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    const uRes = u("uRes"), uTime = u("uTime"), uCore = u("uCore"), uR = u("uR"), uScroll = u("uScroll"), uCharge = u("uCharge");

    const off = engine.subscribe((f) => {
      const s = f.fieldScale;
      const w = Math.round(f.W * s), h = Math.round(f.H * s);
      if (field.width !== w || field.height !== h) { field.width = w; field.height = h; gl.viewport(0, 0, w, h); }
      gl.uniform2f(uRes, w, h); gl.uniform1f(uTime, f.t);
      gl.uniform2f(uCore, f.core.x * s, (f.H - f.core.y) * s); gl.uniform1f(uR, f.core.r * s);
      gl.uniform1f(uScroll, Math.min(1, f.scrollY / f.H));
      gl.uniform1f(uCharge, f.charge);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }, ORDER.field);

    return () => { off(); gl.getExtension("WEBGL_lose_context")?.loseContext(); };
  }, [engine]);

  return <canvas ref={ref} className="field" aria-hidden="true" />;
};
