export interface MenuItem {
  name: string;
  description: string;
  price: string;
}

export interface MenuCategory {
  name: string;
  items: MenuItem[];
}

export const menuData: MenuCategory[] = [
  {
    name: "Pizzor",
    items: [
      { name: "Margherita", description: "Tomatsås, mozzarella, färsk basilika", price: "95 kr" },
      { name: "Vesuvio", description: "Tomatsås, mozzarella, skinka", price: "100 kr" },
      { name: "Capricciosa", description: "Tomatsås, mozzarella, skinka, champinjoner", price: "105 kr" },
      { name: "Hawaii", description: "Tomatsås, mozzarella, skinka, ananas", price: "105 kr" },
      { name: "Parma", description: "Tomatsås, mozzarella, parmaskinka, ruccola, parmesan", price: "120 kr" },
      { name: "Quattro Formaggi", description: "Tomatsås, mozzarella, gorgonzola, parmesan, getost", price: "115 kr" },
      { name: "Calzone", description: "Inbakad pizza med skinka, champinjoner, mozzarella", price: "110 kr" },
      { name: "Vegetariana", description: "Tomatsås, mozzarella, paprika, lök, oliver, champinjoner", price: "105 kr" },
    ],
  },
  {
    name: "Kebab",
    items: [
      { name: "Kebabtallrik", description: "Strimlad kebabkött med pommes frites, sallad, sås", price: "125 kr" },
      { name: "Kebabrulle", description: "Kebabkött inrullad i tunnbröd med sallad, lök, sås", price: "115 kr" },
      { name: "Kebabpizza", description: "Tomatsås, mozzarella, kebabkött, lök, paprika, feferoni, sås", price: "120 kr" },
      { name: "Kycklingkebabtallrik", description: "Strimlad kyckling med pommes frites, sallad, sås", price: "125 kr" },
    ],
  },
  {
    name: "Sallader",
    items: [
      { name: "Grekinsallad", description: "Sallad, tomat, gurka, oliver, fetaost, lök", price: "95 kr" },
      { name: "Kycklingsallad", description: "Sallad, tomat, gurka, grillad kyckling, croutons, dressing", price: "105 kr" },
      { name: "Kebabsallad", description: "Sallad, tomat, gurka, lök, kebabkött, feferoni, sås", price: "110 kr" },
      { name: "Räksallad", description: "Sallad, tomat, gurka, räkor, ägg, majs, dressing", price: "110 kr" },
    ],
  },
  {
    name: "Barnmeny",
    items: [
      { name: "Barnpizza", description: "Mindre pizza med valfri fyllning", price: "65 kr" },
      { name: "Barnmeny med strips", description: "Korv eller nuggets med pommes frites", price: "60 kr" },
    ],
  },
  {
    name: "Läsk & Dryck",
    items: [
      { name: "Coca-Cola / Fanta / Sprite", description: "33 cl burk", price: "15 kr" },
      { name: "Vatten", description: "33 cl flaska", price: "15 kr" },
      { name: "Ramläsk", description: "33 cl flaska", price: "20 kr" },
    ],
  },
];