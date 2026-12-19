import { useEffect, useRef } from "react";
import { useEngine } from "./engine";

/** The dot beside a heading or idea. The neuron layer grows a connection to it and fires it. */
export const Synapse = () => {
  const ref = useRef<HTMLSpanElement>(null);
  const engine = useEngine();
  useEffect(() => (ref.current ? engine.addSynapse(ref.current) : undefined), [engine]);
  return <span ref={ref} className="syn" aria-hidden="true" />;
};
