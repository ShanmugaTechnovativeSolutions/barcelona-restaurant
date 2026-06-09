import React, { useState } from "react";
import FoodCard from "./FoodCard";
import CategoryFilter from "./CategoryFilter";
import { foodMenuData } from "../data/foodMenuData";

const FoodMenu = () => {
  const [selectedCategory, setSelectedCategory] = useState("ALL");

  const categories = [
    "ALL",
    ...new Set(foodMenuData.map((item) => item.category)),
  ];

  const filteredItems =
    selectedCategory === "ALL"
      ? foodMenuData
      : foodMenuData.filter((item) => item.category === selectedCategory);

  return (
    <div className="py-8 px-4 md:px-8">
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center items-center gap-2 sm:gap-3 mb-4">
            <div className="w-8 sm:w-12 h-px bg-gradient-to-r from-transparent to-primary"></div>
            <p className="text-[10px] tracking-[0.2em] text-primary uppercase font-bold">
              CULINARY JOURNEY
            </p>
            <div className="w-8 sm:w-12 h-px bg-gradient-to-l from-transparent to-primary"></div>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            SIGNATURE <span className="text-primary">SHAREABLES</span>
          </h2>
          <p className="text-white/60 text-sm max-w-2xl mx-auto">
            Experience the perfect fusion of Spanish passion and Indian flavors,
            crafted with the finest ingredients
          </p>
        </div>

        {/* Category Filter */}
        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />

        {/* Food Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <FoodCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FoodMenu;
