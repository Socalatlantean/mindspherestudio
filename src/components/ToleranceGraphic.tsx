/**
 * Widened Window of Tolerance — a clinical-grade, museum-aesthetic SVG graphic.
 * Represents the polyvagal zones: hyperarousal, window of tolerance, hypoarousal.
 */
export const ToleranceGraphic = () => {
  return (
    <div className="relative w-full max-w-xl mx-auto select-none" aria-hidden="true">
      <svg viewBox="0 0 500 320" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
        {/* Grid lines — subtle research aesthetic */}
        {Array.from({ length: 9 }).map((_, i) => (
          <line
            key={`h-${i}`}
            x1="40" y1={40 + i * 30}
            x2="460" y2={40 + i * 30}
            stroke="hsl(200 10% 50%)"
            strokeOpacity="0.08"
            strokeWidth="0.5"
          />
        ))}
        {Array.from({ length: 15 }).map((_, i) => (
          <line
            key={`v-${i}`}
            x1={40 + i * 30} y1="40"
            x2={40 + i * 30} y2="280"
            stroke="hsl(200 10% 50%)"
            strokeOpacity="0.08"
            strokeWidth="0.5"
          />
        ))}

        {/* Hyperarousal zone (top) */}
        <path
          d="M40 40 L460 40 L460 100 Q350 120 250 110 Q150 100 40 120 Z"
          fill="hsl(0 60% 55%)"
          fillOpacity="0.06"
        />
        <text x="55" y="70" fill="hsl(0 60% 55%)" fillOpacity="0.4" fontSize="9" fontFamily="Space Grotesk, sans-serif" letterSpacing="0.15em">
          HYPERAROUSAL
        </text>

        {/* Window of Tolerance (center) — the expanded zone */}
        <path
          d="M40 120 Q150 100 250 110 Q350 120 460 100 L460 200 Q350 220 250 210 Q150 200 40 220 Z"
          fill="hsl(185 70% 50%)"
          fillOpacity="0.08"
        />
        <path
          d="M40 120 Q150 100 250 110 Q350 120 460 100"
          stroke="hsl(185 70% 50%)"
          strokeOpacity="0.3"
          strokeWidth="1.5"
          fill="none"
        />
        <path
          d="M40 220 Q150 200 250 210 Q350 220 460 200"
          stroke="hsl(185 70% 50%)"
          strokeOpacity="0.3"
          strokeWidth="1.5"
          fill="none"
        />
        {/* Expanding arrows */}
        <line x1="250" y1="115" x2="250" y2="90" stroke="hsl(185 70% 50%)" strokeOpacity="0.25" strokeWidth="1" markerEnd="url(#arrowUp)" />
        <line x1="250" y1="205" x2="250" y2="230" stroke="hsl(185 70% 50%)" strokeOpacity="0.25" strokeWidth="1" markerEnd="url(#arrowDown)" />

        <text x="250" y="165" fill="hsl(185 70% 50%)" fillOpacity="0.6" fontSize="11" fontFamily="Space Grotesk, sans-serif" letterSpacing="0.12em" textAnchor="middle" fontWeight="500">
          WINDOW OF TOLERANCE
        </text>

        {/* Hypoarousal zone (bottom) */}
        <path
          d="M40 220 Q150 200 250 210 Q350 220 460 200 L460 280 L40 280 Z"
          fill="hsl(220 50% 45%)"
          fillOpacity="0.06"
        />
        <text x="55" y="265" fill="hsl(220 50% 45%)" fillOpacity="0.4" fontSize="9" fontFamily="Space Grotesk, sans-serif" letterSpacing="0.15em">
          HYPOAROUSAL
        </text>

        {/* Axis labels */}
        <text x="250" y="305" fill="hsl(200 10% 50%)" fillOpacity="0.3" fontSize="8" fontFamily="Space Grotesk, sans-serif" letterSpacing="0.2em" textAnchor="middle">
          REGULATION SPECTRUM
        </text>

        {/* Arrow markers */}
        <defs>
          <marker id="arrowUp" markerWidth="6" markerHeight="6" refX="3" refY="6" orient="auto">
            <path d="M0 6 L3 0 L6 6" fill="none" stroke="hsl(185 70% 50%)" strokeOpacity="0.25" strokeWidth="1" />
          </marker>
          <marker id="arrowDown" markerWidth="6" markerHeight="6" refX="3" refY="0" orient="auto">
            <path d="M0 0 L3 6 L6 0" fill="none" stroke="hsl(185 70% 50%)" strokeOpacity="0.25" strokeWidth="1" />
          </marker>
        </defs>
      </svg>
    </div>
  );
};
