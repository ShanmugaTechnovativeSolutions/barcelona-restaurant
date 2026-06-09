import React from "react";

const CategoryFilter = ({ categories, selectedCategory, onCategoryChange }) => {
  return (
    <div className="flex flex-nowrap sm:flex-wrap justify-start sm:justify-center gap-2 sm:gap-3 mb-8 sm:mb-12 overflow-x-auto pb-4 sm:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={`flex-shrink-0 px-3 sm:px-4 md:px-5 py-1.5 sm:py-2 text-[8px] sm:text-[9px] md:text-[10px] tracking-[0.15em] sm:tracking-[0.18em] md:tracking-[0.2em] uppercase transition-all duration-300 rounded-full whitespace-nowrap ${
            selectedCategory === category
              ? "bg-primary text-white font-bold shadow-lg shadow-primary/40"
              : "border border-white/15 text-white/50 hover:border-primary hover:text-primary hover:bg-primary/5"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
