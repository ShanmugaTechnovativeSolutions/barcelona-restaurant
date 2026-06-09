// Updated Restaurant.jsx that uses your existing components
import React, { useState } from "react";
import {
  Utensils,
  GlassWater,
  Pizza,
  Clock,
  MapPin,
  Phone,
  ChevronDown,
} from "lucide-react";
import FoodMenu from "./FoodMenu";
import DrinksSection from "./DrinksSection"; // Use your existing component
import logo from "../assets/logo/logoremove.png";
import logoname from "../assets/logo/logonameremove.png";

const Restaurant = () => {
  const [activeMenu, setActiveMenu] = useState("food");

  return (
    <div className="min-h-screen bg-dark">
      {/* Hero Banner Section - Responsive */}
      <div className="relative h-[50vh] sm:h-[60vh] md:h-[70vh] lg:h-[80vh] overflow-hidden">
        {/* Background Image with Parallax Effect - Disabled on mobile for performance */}
        <div
          className="absolute inset-0 bg-cover bg-center sm:bg-fixed"
          style={{
            backgroundImage:
              "url('https://images.pexels.com/photos/260922/pexels-photo-260922.jpeg?auto=compress&cs=tinysrgb&w=1600')",
            backgroundPosition: "center 30%",
          }}
        >
          {/* Gradient Overlay - More prominent on mobile */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-dark"></div>
        </div>

        {/* Additional Gradient for better text readability */}
        {/* <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/10 to-transparent"></div> */}

        {/* Content Container */}
        <div className="relative h-full flex items-center justify-center text-center px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            {/* Logo Section - Responsive sizing */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 mb-4 sm:mb-6 mt-10">
              <img
                src={logo}
                alt="Barcelona Logo"
                className="h-20 sm:h-28 md:h-32 lg:h-40 w-auto object-contain"
              />
              <img
                src={logoname}
                alt="Barcelona"
                className="h-20 md:h-40 w-auto object-contain"
              />
            </div>
         
          </div>
        </div>
      </div>

      {/* Menu Toggle Section - Fully Responsive Sticky */}
      <div className="sticky top-16 sm:top-20 z-40 bg-dark/95 backdrop-blur-xl border-b border-white/10">
        <div className="container mx-auto px-3 sm:px-4">
          <div className="flex justify-center gap-2 sm:gap-4 md:gap-6 py-4">
            <button
              onClick={() => setActiveMenu("food")}
              className={`group relative px-4 sm:px-6 md:px-8 py-2 sm:py-2.5 md:py-3 rounded-full transition-all duration-300 ${
                activeMenu === "food"
                  ? "bg-primary text-white shadow-lg shadow-primary/30"
                  : "bg-white/5 text-white/70 hover:bg-white/10"
              }`}
            >
              <div className="flex items-center gap-1.5 sm:gap-2">
                <Pizza
                  className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${
                    activeMenu === "food"
                      ? "text-white"
                      : "group-hover:text-primary"
                  }`}
                />
                <span className="text-[10px] sm:text-xs md:text-sm font-semibold tracking-wide uppercase">
                  Food Menu
                </span>
              </div>
            
            </button>

            <button
              onClick={() => setActiveMenu("drinks")}
              className={`group relative px-4 sm:px-6 md:px-8 py-2 sm:py-2.5 md:py-3 rounded-full transition-all duration-300 ${
                activeMenu === "drinks"
                  ? "bg-primary text-white shadow-lg shadow-primary/30"
                  : "bg-white/5 text-white/70 hover:bg-white/10"
              }`}
            >
              <div className="flex items-center gap-1.5 sm:gap-2">
                <GlassWater
                  className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${
                    activeMenu === "drinks"
                      ? "text-white"
                      : "group-hover:text-primary"
                  }`}
                />
                <span className="text-[10px] sm:text-xs md:text-sm font-semibold tracking-wide uppercase">
                  Drink Menu
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Menu Content with responsive padding */}
      <div className="py-6 sm:py-8 md:py-12">
        {activeMenu === "food" ? <FoodMenu /> : <DrinksSection />}
      </div>

      {/* Custom Animations */}
      <style>{`
        @keyframes bounce {
          0%, 100% { 
            transform: translateY(0); 
          }
          50% { 
            transform: translateY(8px); 
          }
        }
        
        @keyframes pulse {
          0%, 100% {
            opacity: 0.5;
            transform: translateY(0);
          }
          50% {
            opacity: 1;
            transform: translateY(4px);
          }
        }
        
        .animate-bounce {
          animation: bounce 2s ease-in-out infinite;
        }
        
        .animate-pulse {
          animation: pulse 1.5s ease-in-out infinite;
        }

        /* Smooth scroll behavior */
        html {
          scroll-behavior: smooth;
        }

        /* Better touch targets on mobile */
        @media (max-width: 640px) {
          button {
            cursor: pointer;
            -webkit-tap-highlight-color: transparent;
          }
        }
      `}</style>
    </div>
  );
};

export default Restaurant;
