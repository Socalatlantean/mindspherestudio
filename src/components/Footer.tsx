import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="border-t border-border/60">
      <div className="container mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <Link to="/" className="font-serif text-xl font-semibold text-gradient">
            Mindsphere
          </Link>

          <div className="flex items-center gap-8 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
            <Link to="/blog" className="hover:text-foreground transition-colors">Futureform</Link>
            <Link to="/retreats" className="hover:text-foreground transition-colors">Retreats</Link>
            <a href="#" className="hover:text-foreground transition-colors">Contact</a>
            <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border/40 text-center text-xs text-muted-foreground/60">
          <p>&copy; {new Date().getFullYear()} Mindsphere. A future civic institution for human clarity.</p>
        </div>
      </div>
    </footer>
  );
};
