export default function MapComponent() {
  return (
    <div className="relative w-full h-full bg-gradient-to-br from-primary/10 via-primary/5 to-accent/10 rounded-2xl overflow-hidden flex items-center justify-center">
      {/* Decorative grid lines — like a map */}
      <svg className="absolute inset-0 w-full h-full opacity-20" aria-hidden="true">
        <defs>
          <pattern id="mapGrid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
              className="text-primary/30"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#mapGrid)" />
      </svg>

      {/* Decorative circles suggesting map contours */}
      <svg className="absolute inset-0 w-full h-full opacity-10" aria-hidden="true">
        <circle
          cx="50%"
          cy="50%"
          r="120"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          className="text-primary"
        />
        <circle
          cx="50%"
          cy="50%"
          r="180"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.5"
          className="text-primary"
        />
        <circle
          cx="50%"
          cy="50%"
          r="240"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.3"
          className="text-primary"
        />
      </svg>

      {/* Location pin */}
      <div className="relative z-10 flex flex-col items-center gap-2">
        <div className="relative">
          <svg
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="drop-shadow-md"
          >
            <defs>
              <linearGradient id="pinGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(var(--primary-h, 0), var(--primary-s, 70%), var(--primary-l, 45%))" />
                <stop offset="100%" stopColor="hsl(var(--primary-h, 0), var(--primary-s, 70%), var(--primary-l, 35%))" />
              </linearGradient>
            </defs>
            <path
              d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"
              fill="url(#pinGradient)"
              stroke="white"
              strokeWidth="1.5"
            />
            <circle cx="12" cy="10" r="3" fill="white" />
          </svg>
        </div>
        <p className="text-sm font-medium text-foreground bg-white/80 backdrop-blur-sm px-4 py-1.5 rounded-full shadow-sm border border-border/50">
          Edsvikens centrum, Sollentuna
        </p>
      </div>
    </div>
  );
}