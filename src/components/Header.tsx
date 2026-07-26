export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <nav className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a
          href="#"
          className="font-heading text-xl text-foreground tracking-wide"
        >
          pizzeria
        </a>
        <div className="flex items-center gap-6 text-sm font-medium">
          <a
            href="#menu"
            className="text-foreground/70 hover:text-primary transition-colors duration-200"
          >
            Meny
          </a>
          <a
            href="#location"
            className="text-foreground/70 hover:text-primary transition-colors duration-200"
          >
            Hitta hit
          </a>
          <a
            href="#contact"
            className="text-foreground/70 hover:text-primary transition-colors duration-200"
          >
            Kontakt
          </a>
        </div>
      </nav>
    </header>
  );
}