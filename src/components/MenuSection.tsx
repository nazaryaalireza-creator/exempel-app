import { menuData } from "../menu-data";

export default function MenuSection() {
  return (
    <section id="menu" className="py-20 px-4 bg-background">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl text-foreground">
            Vår meny
          </h2>
          <p className="mt-3 text-foreground/60 text-base">
            Alla våra rätter tillagas med färska råvaror
          </p>
        </div>

        <div className="space-y-14">
          {menuData.map((category) => (
            <div key={category.name}>
              <h3 className="font-heading text-xl sm:text-2xl text-primary mb-5 pb-2 border-b border-border">
                {category.name}
              </h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {category.items.map((item) => (
                  <div
                    key={item.name}
                    className="menu-item-card bg-white rounded-xl p-5 shadow-sm border border-border/50"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <h4 className="font-semibold text-foreground text-base">
                          {item.name}
                        </h4>
                        <p className="text-sm text-foreground/60 mt-1 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                      <span className="shrink-0 font-semibold text-foreground text-sm bg-muted px-3 py-1 rounded-full">
                        {item.price}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}