export default function Footer() {
  return (
    <footer id="contact" className="py-12 px-4 bg-foreground text-background">
      <div className="max-w-4xl mx-auto text-center">
        <h3 className="font-heading text-lg text-background/80 tracking-wide">
          pizzeria
        </h3>
        <p className="mt-2 text-sm text-background/50">
          Edsvikens centrum &middot; Sollentuna
        </p>
        <p className="mt-1 text-sm text-background/50">
          Ring oss för beställning &middot; 08-XXX XXX
        </p>
        <div className="mt-6 pt-6 border-t border-background/10 text-xs text-background/40">
          &copy; {new Date().getFullYear()} pizzeria. Alla rättigheter
          reserverade.
        </div>
      </div>
    </footer>
  );
}