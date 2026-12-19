import { useEffect, useRef } from "react";
import { ORDER, useEngine } from "./engine";

export const ScrollProgress = () => {
  const ref = useRef<HTMLDivElement>(null);
  const engine = useEngine();
  useEffect(() => engine.subscribe(({ scrollY, H }) => {
    const max = document.documentElement.scrollHeight - H;
    if (ref.current) ref.current.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
  }, ORDER.progress), [engine]);
  return <div ref={ref} className="progress" aria-hidden="true" />;
};
