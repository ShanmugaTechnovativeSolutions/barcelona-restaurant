import React from "react";
import { Sparkles, Flame } from "lucide-react";

const FoodCard = ({ item }) => {
  return (
    <div className="group relative bg-gradient-to-b from-white/5 to-dark/80 backdrop-blur-sm rounded-xl overflow-hidden border border-white/10 hover:border-primary/40 transition-all duration-300 h-full flex flex-col">
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          onError={(e) => {
            e.target.src =
              "https://via.placeholder.com/400x300?text=Delicious+Food";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/50 to-transparent"></div>

        {/* Price Badge */}
        <div className="absolute bottom-3 right-3">
          <span className="text-sm font-bold text-primary bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-full">
            {item.price}
          </span>
        </div>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          {item.isNew && (
            <span className="text-[8px] tracking-wide text-white bg-green-500/90 backdrop-blur-sm px-2 py-1 rounded-full flex items-center gap-1">
              <Sparkles className="w-2.5 h-2.5" />
              NEW
            </span>
          )}
          {item.isSpicy && (
            <span className="text-[8px] tracking-wide text-white bg-red-500/90 backdrop-blur-sm px-2 py-1 rounded-full flex items-center gap-1">
              <Flame className="w-2.5 h-2.5" />
              SPICY
            </span>
          )}
          {item.isPopular && (
            <span className="text-[8px] tracking-wide text-primary bg-dark/80 backdrop-blur-sm px-2 py-1 rounded-full border border-primary/40 flex items-center gap-1">
              <Sparkles className="w-2.5 h-2.5" />
              POPULAR
            </span>
          )}
        </div>

        {/* Dietary Icons */}
        {item.dietary && (
          <div className="absolute top-3 right-3 flex gap-1">
            {item.dietary.veg && (
              <span className="text-[8px] text-white bg-green-600/80 px-1.5 py-0.5 rounded">
                VEG
              </span>
            )}
            {item.dietary.nonVeg && (
              <span className="text-[8px] text-white bg-red-600/80 px-1.5 py-0.5 rounded">
                NON-VEG
              </span>
            )}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-sm sm:text-base font-bold text-white uppercase group-hover:text-primary transition-colors duration-300">
            {item.name}
          </h3>
        </div>

        {item.description && (
          <p className="text-[10px] text-white/50 mb-3 line-clamp-2">
            {item.description}
          </p>
        )}

        <button className="mt-auto w-full py-2 text-[9px] tracking-[0.15em] text-white/80 uppercase border border-white/15 hover:bg-primary hover:text-black hover:border-primary transition-all duration-300 rounded-lg">
          ORDER NOW
        </button>
      </div>
    </div>
  );
};

export default FoodCard;
