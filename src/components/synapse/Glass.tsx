import type { CSSProperties, ReactNode } from "react";

type Props = { children: ReactNode; className?: string; style?: CSSProperties };

/** Frosted glass panel: text sits on glass so the light never swallows it. */
export const Glass = ({ children, className, style }: Props) => (
  <div className={className ? `glass ${className}` : "glass"} style={style}>{children}</div>
);
