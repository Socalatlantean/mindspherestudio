import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const links = [
  { name: "Home", to: "/" },
  { name: "The App", to: "/app" },
  { name: "Futureform", to: "/blog" },
  { name: "Retreats", to: "/retreats" },
];

export const SynapseHeader = () => {
  const [open, setOpen] = useState(false);
  const [hide, setHide] = useState(false);

  useEffect(() => {
    let lastY = 0;
    const onScroll = () => { const y = window.scrollY; setHide(y > lastY && y > 200); lastY = y; };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const items = (onClick?: () => void) => (
    <>
      {links.map((l) => <Link key={l.to} to={l.to} onClick={onClick}>{l.name}</Link>)}
      <a href="#close" onClick={onClick}>Contact</a>
    </>
  );

  return (
    <>
      <div className={open ? "sheet open" : "sheet"} id="sheet" role="dialog" aria-modal="true" aria-label="Menu">
        <button type="button" className="menu-btn mono" onClick={() => setOpen(false)}>Close</button>
        {items(() => setOpen(false))}
      </div>
      <header className={hide ? "hide" : undefined}>
        <Link to="/" className="mark" aria-label="Mindsphere home">Mindsphere</Link>
        <nav className="top mono" aria-label="Primary">{items()}</nav>
        <button type="button" className="menu-btn mono" aria-expanded={open} aria-controls="sheet" onClick={() => setOpen(true)}>Menu</button>
      </header>
    </>
  );
};

export const SynapseFooter = () => (
  <footer>
    <div>
      <Link to="/" className="mark">Mindsphere</Link>
      <div className="mono" style={{ marginTop: 12 }}>© {new Date().getFullYear()} Mindsphere. A future civic institution for human clarity.</div>
    </div>
    <nav className="mono" aria-label="Footer">
      <Link to="/">Home</Link>
      <Link to="/blog">Futureform</Link>
      <Link to="/retreats">Retreats</Link>
      <a href="#close">Contact</a>
      <a href="#top">Privacy</a>
    </nav>
  </footer>
);
