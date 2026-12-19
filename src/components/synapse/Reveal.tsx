import { cloneElement, isValidElement, type CSSProperties, type ReactNode } from "react";

type Props = { as?: "h1" | "h2" | "h3" | "p"; children: ReactNode; className?: string; style?: CSSProperties };

/** Word-by-word reveal: every word is its own span with a staggered delay; `.on` (set on scroll) plays it. */
export const Reveal = ({ as: Tag = "h2", children, className, style }: Props) => {
  let i = 0;
  const walk = (node: ReactNode, path: string): ReactNode => {
    if (typeof node === "string") {
      return node.split(/(\s+)/).map((w, j) => {
        if (!w) return null;
        if (/^\s+$/.test(w)) return w;
        return <span key={`${path}-${j}`} className="w" style={{ transitionDelay: `${(i++ * 0.055).toFixed(3)}s` }}>{w}</span>;
      });
    }
    if (Array.isArray(node)) return node.map((n, j) => walk(n, `${path}-${j}`));
    if (isValidElement<{ children?: ReactNode }>(node) && (node.type === "em" || node.type === "i" || node.type === "span")) {
      return cloneElement(node, { key: path }, walk(node.props.children, `${path}-c`));
    }
    return node;
  };
  return <Tag className={className ? `reveal ${className}` : "reveal"} style={style}>{walk(children, "w")}</Tag>;
};
