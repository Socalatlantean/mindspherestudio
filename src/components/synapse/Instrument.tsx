import type { CSSProperties } from "react";

const len = (n: number) => ({ "--len": Math.ceil(n) + 1 }) as CSSProperties;
const TAU = Math.PI * 2;

type Props = { grid?: boolean; on?: boolean; className?: string };

/** A measuring instrument: calibration ring, crosshair, quiet coordinates. */
export const Instrument = ({ grid = false, on = false, className = "" }: Props) => {
  const ticks = Array.from({ length: 120 }, (_, i) => {
    const a = (i * Math.PI) / 60, L = i % 30 === 0 ? 7 : i % 5 === 0 ? 3.2 : 1.4;
    return <line key={i} x1={96 * Math.cos(a)} y1={96 * Math.sin(a)} x2={(96 - L) * Math.cos(a)} y2={(96 - L) * Math.sin(a)} style={len(L)} />;
  });
  const marks: [string, number, number][] = [["000", 0, -99], ["090", 100, 1.4], ["180", 0, 103], ["270", -100, 1.4]];
  const hairs: [number, number][] = [[-104, -22], [22, 104]];
  const lines = [-80, -60, -40, -20, 0, 20, 40, 60, 80];
  return (
    <svg className={`geo ${on ? "on " : ""}${className}`} viewBox="-100 -100 200 200" aria-hidden="true">
      <g className="ring-a">
        <circle r={96} style={len(TAU * 96)} />
        {ticks}
      </g>
      <circle r={70} className="faint" style={len(TAU * 70)} />
      {marks.map(([t, x, y]) => <text key={t} x={x} y={y} className="inscr" textAnchor="middle">{t}</text>)}
      {hairs.map(([a, b]) => (
        <g key={a}>
          <line x1={a} y1={0} x2={b} y2={0} className="faint" style={len(b - a)} />
          <line x1={0} y1={a} x2={0} y2={b} className="faint" style={len(b - a)} />
        </g>
      ))}
      {grid && lines.map((i) => (
        <g key={i}>
          <line x1={i} y1={-90} x2={i} y2={90} className="hair" style={len(180)} />
          <line x1={-90} y1={i} x2={90} y2={i} className="hair" style={len(180)} />
        </g>
      ))}
    </svg>
  );
};
