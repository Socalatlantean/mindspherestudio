import { useEffect, useRef } from "react";
import { ORDER, useEngine } from "./engine";

const RINGS = [1, 2, 3, 4, 5, 6, 7];

/** A wireframe sphere whose meridians slowly turn. */
export const MeshSphere = ({ index = 0 }: { index?: number }) => {
  const ref = useRef<SVGGElement>(null);
  const engine = useEngine();

  useEffect(() => {
    const g = ref.current;
    if (!g) return;
    return engine.subscribe(({ t }) => {
      const els = g.children;
      for (let j = 0; j < els.length; j++) els[j].setAttribute("rx", Math.abs(46 * Math.cos(((j + 1) * Math.PI) / 8 + t * 0.35 + index)).toFixed(2));
    }, ORDER.mesh);
  }, [engine, index]);

  return (
    <svg className="mesh" viewBox="-50 -50 100 100" aria-hidden="true">
      <circle r={46} />
      <g ref={ref}>{RINGS.map((i) => <ellipse key={i} rx={46 * Math.sin((i * Math.PI) / 8)} ry={46} />)}</g>
      {RINGS.map((i) => <ellipse key={i} rx={46 * Math.sin((i * Math.PI) / 8)} ry={46} transform="rotate(90)" />)}
    </svg>
  );
};
