import React, { useState } from "react";
import {
  Beer,
  Wine,
  Star,
  Martini,
  Award,
  Globe,
  Coffee,
  Clock,
  Sparkles,
  ImageIcon,
} from "lucide-react";
import { drinkMenuData } from "../data/drinkMenuData";

const DrinkMenu = () => {
  const [activeSection, setActiveSection] = useState("beer");
  const [imagesLoaded, setImagesLoaded] = useState({});

  const getIcon = (iconName) => {
    const icons = {
      Beer: Beer,
      Wine: Wine,
      Star: Star,
      Cocktail: Martini, // Using Martini instead of Cocktail
      Award: Award,
      Globe: Globe,
      Coffee: Coffee,
    };
    const IconComponent = icons[iconName] || Martini;
    return <IconComponent className="w-5 h-5" />;
  };

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleImageLoad = (drinkName) => {
    setImagesLoaded((prev) => ({ ...prev, [drinkName]: true }));
  };

  const handleImageError = (drinkName) => {
    setImagesLoaded((prev) => ({ ...prev, [drinkName]: false }));
  };

  // Temporary image component that shows placeholder until real images are added
  const DrinkImage = ({ drink, className }) => {
    const [imgError, setImgError] = useState(false);

    // Temporary placeholder colors based on drink category
    const getPlaceholderColor = () => {
      if (drink.name.includes("Margarita") || drink.name.includes("Mojito"))
        return "from-green-500/20 to-lime-500/20";
      if (drink.name.includes("Martini"))
        return "from-purple-500/20 to-pink-500/20";
      if (drink.name.includes("Whiskey") || drink.name.includes("Bourbon"))
        return "from-amber-500/20 to-orange-500/20";
      if (drink.name.includes("Vodka") || drink.name.includes("Gin"))
        return "from-blue-500/20 to-cyan-500/20";
      if (drink.name.includes("Beer") || drink.name.includes("Lager"))
        return "from-yellow-500/20 to-amber-500/20";
      if (drink.name.includes("Wine")) return "from-red-500/20 to-rose-500/20";
      return "from-primary/20 to-primary/5";
    };

    return (
      <div
        className={`relative w-full h-full rounded-lg overflow-hidden bg-gradient-to-br ${getPlaceholderColor()}`}
      >
        {!imgError ? (
          <img
            src={drink.image}
            alt={drink.name}
            className={`w-full h-full object-cover transition-opacity duration-300 ${
              imagesLoaded[drink.name] ? "opacity-100" : "opacity-0"
            }`}
            onLoad={() => handleImageLoad(drink.name)}
            onError={() => {
              handleImageError(drink.name);
              setImgError(true);
            }}
          />
        ) : null}

        {/* Placeholder while image loads or if image doesn't exist */}
        {(!imagesLoaded[drink.name] || imgError) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl mb-2">{drink.imagePlaceholder}</span>
            <p className="text-white/40 text-[10px] tracking-wider">
              Coming Soon
            </p>
          </div>
        )}

        {/* Glass morphism overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark via-dark/95 to-dark py-12 px-4 md:px-8">
      {/* Hero Section */}
      <div className="relative mb-16 text-center">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-96 h-96 rounded-full bg-primary blur-[120px] opacity-20"></div>
        </div>
        <div className="relative z-10">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-wider">
            DRINK<span className="text-primary"> MENU</span>
          </h1>
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mb-6"></div>
          <p className="text-white/60 text-sm tracking-[0.2em] uppercase max-w-2xl mx-auto">
            Explore our curated selection of premium beverages, signature
            cocktails, and global favorites
          </p>
        </div>
      </div>

      {/* Sticky Navigation */}
      <div className="sticky top-20 z-40 mb-12 overflow-x-auto scrollbar-hide">
        <div className="flex gap-2 md:gap-3 justify-center min-w-max px-4">
          {drinkMenuData.sections.map((section) => (
            <button
              key={section.id}
              onClick={() => scrollToSection(section.id)}
              className={`px-4 md:px-6 py-2.5 rounded-full text-xs md:text-sm font-semibold tracking-wide transition-all duration-300 whitespace-nowrap flex items-center gap-2 ${
                activeSection === section.id
                  ? "bg-primary text-white shadow-lg shadow-primary/30"
                  : "bg-white/5 text-white/70 hover:bg-white/10 border border-white/10"
              }`}
            >
              {getIcon(section.icon)}
              <span className="hidden sm:inline">{section.title}</span>
              <span className="sm:hidden">{section.title.split(" ")[0]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Menu Sections */}
      <div className="max-w-7xl mx-auto space-y-20">
        {drinkMenuData.sections.map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-32">
            {/* Section Header */}
            <div className="mb-8 text-center">
              <div className="inline-flex items-center gap-3 mb-3">
                <div className="w-8 h-px bg-gradient-to-r from-transparent to-primary"></div>
                <div className="text-primary">{getIcon(section.icon)}</div>
                <div className="w-8 h-px bg-gradient-to-l from-transparent to-primary"></div>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 tracking-wide">
                {section.title}
              </h2>
              {section.subtitle && (
                <p className="text-primary/80 text-sm tracking-wide italic">
                  {section.subtitle}
                </p>
              )}
              <div className="w-16 h-px bg-white/10 mx-auto mt-4"></div>
            </div>

            {/* Menu Items Grid */}
            <div className="space-y-12">
              {section.items.map((itemGroup, idx) => (
                <div key={idx}>
                  {itemGroup.category && (
                    <h3 className="text-xl font-semibold text-primary mb-4 pb-2 border-b border-white/10 inline-block">
                      {itemGroup.category}
                    </h3>
                  )}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {itemGroup.drinks.map((drink, drinkIdx) => (
                      <div
                        key={drinkIdx}
                        className={`group relative bg-white/5 backdrop-blur-sm rounded-xl overflow-hidden border transition-all duration-300 hover:scale-105 hover:shadow-xl ${
                          drink.isPopular
                            ? "border-primary/50 hover:border-primary shadow-lg shadow-primary/10"
                            : "border-white/10 hover:border-white/20"
                        }`}
                      >
                        {/* Image Container */}
                        <div className="relative h-48 overflow-hidden">
                          <DrinkImage drink={drink} />

                          {/* Popular Badge */}
                          {drink.isPopular && (
                            <div className="absolute top-3 right-3 bg-primary/90 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1">
                              <Sparkles className="w-3 h-3" />
                              POPULAR
                            </div>
                          )}

                          {/* Price Badge */}
                          <div className="absolute bottom-3 right-3 bg-black/70 backdrop-blur-sm text-primary font-bold px-3 py-1.5 rounded-full text-sm">
                            {drink.price}
                          </div>
                        </div>

                        {/* Content */}
                        <div className="p-4">
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="text-white font-semibold text-lg tracking-wide">
                              {drink.name}
                            </h4>
                          </div>

                          {drink.description && (
                            <p className="text-white/50 text-xs leading-relaxed line-clamp-2">
                              {drink.description}
                            </p>
                          )}

                          {/* Add to Cart Button (Optional) */}
                          <button className="mt-3 w-full py-2 rounded-lg bg-white/5 hover:bg-primary/20 text-white/70 hover:text-white text-xs font-semibold tracking-wide transition-all duration-300 border border-white/10 hover:border-primary/30">
                            ORDER NOW
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}

        {/* Happy Hour Section */}
        <div className="relative mt-20">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-full max-w-4xl h-64 rounded-full bg-primary blur-[100px] opacity-10"></div>
          </div>
          <div className="relative bg-gradient-to-r from-primary/20 via-primary/10 to-transparent backdrop-blur-sm rounded-2xl border border-primary/30 p-8 md:p-12 text-center">
            <div className="inline-flex items-center gap-2 bg-primary/20 px-4 py-2 rounded-full mb-6">
              <Clock className="w-4 h-4 text-primary" />
              <span className="text-primary text-xs font-bold tracking-wider">
                {drinkMenuData.happyHour.days} | {drinkMenuData.happyHour.time}
              </span>
            </div>
            <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">
              {drinkMenuData.happyHour.title}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
              {drinkMenuData.happyHour.offers.map((offer, idx) => (
                <div key={idx} className="text-center">
                  <p className="text-white font-bold text-lg mb-1">
                    {offer.item}
                  </p>
                  <p className="text-white/50 text-xs mb-2">
                    {offer.varieties}
                  </p>
                  <p className="text-primary text-2xl font-bold">
                    {offer.price}
                  </p>
                </div>
              ))}
            </div>
            <p className="text-white/40 text-[10px] tracking-wider mt-8">
              Please Drink Responsibly. 21+ Only.
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out forwards;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

export default DrinkMenu;
