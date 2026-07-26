export default function Hero() {
  return (
    <section className="min-h-[80vh] flex items-center justify-center bg-gradient-to-b from-background via-background to-muted px-4 pt-16">
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl text-foreground leading-tight">
          pizzeria
        </h1>
        <p className="mt-4 text-lg sm:text-xl text-foreground/70 font-light leading-relaxed max-w-xl mx-auto">
          Välkommen till Sollentunas pizzeria sedan 1998. Hantverksmässigt
          tillagad pizza, fräscha sallader och smakrika kebabrätter.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#menu"
            className="btn-primary inline-flex items-center gap-2 bg-primary text-on-primary font-semibold px-8 py-3 rounded-lg cursor-pointer"
          >
            Se vår meny
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </a>
          <a
            href="#location"
            className="inline-flex items-center gap-2 text-foreground/70 hover:text-primary font-medium px-8 py-3 rounded-lg border border-border hover:border-primary transition-all duration-200 cursor-pointer"
          >
            Hitta hit
          </a>
        </div>
      </div>
    </section>
  );
}