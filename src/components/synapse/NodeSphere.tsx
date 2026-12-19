import type { CSSProperties } from "react";

/** One of the identical frosted-glass node spheres; each holds its own small light. */
export const NodeSphere = ({ core = 14, delay = 0 }: { core?: number; delay?: number }) => (
  <div className="node" style={{ "--core": `${core}px`, "--delay": `${delay}s` } as CSSProperties}>
    <div className="ball" />
    <div className="node-pool" />
  </div>
);
