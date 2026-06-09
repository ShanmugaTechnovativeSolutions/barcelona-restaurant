import React, { useState } from "react";
import { drinkMenuData } from "../data/drinkMenuData";

const DrinksSection = () => {
  const [selectedCategory, setSelectedCategory] = useState("ALL");

  // Define category mapping
  const categoryMap = {
    "BEER ON TAP": "BEER",
    "WINE SELECTION": "WINE",
    "BARCELONA SIGNATURE COCKTAILS": "COCKTAILS",
    "CLASSIC COCKTAILS": "COCKTAILS",
    "PREMIUM SPIRITS": "SPIRITS",
    "COCKTAILS FOR EVERY PALATE": "COCKTAILS",
    "NON-ALCOHOLIC SIGNATURE DRINKS": "MOCKTAILS",
  };

  // Extract all drink items with proper category mapping
  const allDrinks = [];

  drinkMenuData.sections.forEach((section) => {
    const mappedCategory = categoryMap[section.title] || "COCKTAILS";

    section.items.forEach((itemGroup) => {
      itemGroup.drinks.forEach((drink) => {
        allDrinks.push({
          id: `${section.title}_${drink.name}`
            .replace(/\s/g, "_")
            .toLowerCase(),
          name: drink.name,
          category: mappedCategory,
          price: drink.price,
          description:
            drink.description || `${drink.name} - Premium quality drink`,
          popular: drink.isPopular || false,
          image:
            drink.image ||
            `https://via.placeholder.com/400x300?text=${encodeURIComponent(
              drink.name
            )}`,
          sectionTitle: section.title,
        });
      });
    });
  });

  const categories = [
    "ALL",
    "COCKTAILS",
    "BEER",
    "WINE",
    "SPIRITS",
    "MOCKTAILS",
  ];

  const filteredDrinks =
    selectedCategory === "ALL"
      ? allDrinks
      : allDrinks.filter((drink) => drink.category === selectedCategory);

  return (
    <section className="  px-4 bg-dark relative overflow-hidden">
      {/* Background gradients (same as before) */}
      {/* <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[500px] md:w-[700px] h-[300px] sm:h-[500px] md:h-[700px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, #ee353360 0%, #ee353320 40%, transparent 70%)",
            opacity: 0.4,
          }}
        ></div>
        <div
          className="hidden sm:block absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] md:w-[1000px] h-[600px] md:h-[1000px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, #ee353330 0%, transparent 90%)",
            opacity: 0.3,
          }}
        ></div>
        <div
          className="absolute top-12 sm:top-24 left-1/2 transform -translate-x-1/2 w-[250px] sm:w-[400px] md:w-[500px] h-[200px] sm:h-[250px] md:h-[300px] rounded-full blur-[50px] sm:blur-[70px] md:blur-[80px]"
          style={{ background: "#ee3533", opacity: 0.85 }}
        ></div>
      </div> */}

      <div className="relative z-10 container mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <div className="flex justify-center items-center gap-2 sm:gap-3 md:gap-4 mb-3 sm:mb-4">
            <div className="w-6 sm:w-8 md:w-12 h-px bg-gradient-to-r from-transparent to-white"></div>
            <p className="text-[8px] sm:text-[9px] md:text-[10px] tracking-[0.15em] sm:tracking-[0.2em] md:tracking-[0.3em] text-white uppercase font-bold">
              SIGNATURE LIBATIONS
            </p>
            <div className="w-6 sm:w-8 md:w-12 h-px bg-gradient-to-l from-transparent to-white"></div>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3 sm:mb-4 tracking-tight leading-tight">
            CRAFTED <span className="text-primary">COCKTAILS</span>
          </h1>
          <p className="text-white text-[10px] sm:text-xs tracking-[0.15em] sm:tracking-[0.2em] uppercase max-w-md mx-auto mb-4 sm:mb-6 px-4">
            WHERE MIXOLOGY MEETS ARTISTRY
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-nowrap sm:flex-wrap justify-start sm:justify-center gap-2 sm:gap-3 mb-8 sm:mb-12 overflow-x-auto pb-4 sm:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`flex-shrink-0 px-3 sm:px-4 md:px-5 py-1.5 sm:py-2 text-[8px] sm:text-[9px] md:text-[10px] tracking-[0.15em] sm:tracking-[0.18em] md:tracking-[0.2em] uppercase transition-all duration-300 rounded-full ${
                selectedCategory === category
                  ? "bg-primary text-white font-bold shadow-lg shadow-primary/40"
                  : "border border-white/15 text-white/50 hover:border-primary hover:text-primary hover:bg-primary/5"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Drinks Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
          {filteredDrinks.map((drink) => (
            <div
              key={drink.id}
              className="bg-gradient-to-b from-white/5 to-dark/80 backdrop-blur-sm rounded-xl overflow-hidden border border-white/10 hover:border-primary/40 transition-all duration-300 group"
            >
              <div className="relative h-48 sm:h-52 md:h-56 overflow-hidden">
                <img
                  src={drink.image}
                  alt={drink.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  onError={(e) => {
                    e.target.src = `https://via.placeholder.com/400x300?text=${drink.name.substring(
                      0,
                      20
                    )}`;
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/50 to-transparent"></div>

                <div className="absolute bottom-3 right-3">
                  <span className="text-xs sm:text-sm font-bold text-primary bg-black/60 backdrop-blur-sm px-2 sm:px-3 py-1 sm:py-1.5 rounded-full">
                    {drink.price}
                  </span>
                </div>

                {drink.popular && (
                  <div className="absolute top-3 sm:top-4 left-3 sm:left-4">
                    <span className="text-[7px] sm:text-[8px] md:text-[9px] tracking-[0.15em] sm:tracking-[0.18em] md:tracking-[0.2em] text-primary uppercase bg-dark/70 backdrop-blur-sm px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full border border-primary/40 whitespace-nowrap flex items-center gap-1">
                      ★ POPULAR
                    </span>
                  </div>
                )}
              </div>

              <div className="p-4 sm:p-5">
                <h3 className="text-sm sm:text-base tracking-wider text-white uppercase group-hover:text-primary transition-colors duration-300 font-bold mb-2">
                  {drink.name}
                </h3>
                <p className="text-[8px] sm:text-[9px] md:text-[10px] tracking-[0.08em] sm:tracking-[0.09em] md:tracking-[0.1em] text-white/40 uppercase mb-3 sm:mb-4 line-clamp-2">
                  {drink.description}
                </p>
                <button className="w-full mt-2 py-1.5 sm:py-2 text-[8px] sm:text-[9px] tracking-[0.15em] sm:tracking-[0.2em] text-white/80 uppercase border border-white/15 hover:bg-primary hover:text-black hover:border-primary transition-all duration-300 rounded-lg">
                  ORDER NOW
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredDrinks.length === 0 && (
          <div className="text-center py-12">
            <p className="text-white/60 text-sm">
              No drinks found in this category.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default DrinksSection;
  