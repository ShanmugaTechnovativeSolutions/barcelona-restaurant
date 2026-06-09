import React, { useState, useEffect } from "react";
import { X, ThumbsUp, Award, Globe } from "lucide-react";
import img from "../assets/club/img2.avif";

const WelcomeModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    // Show modal after 2 seconds when page loads
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsOpen(false);
      setIsClosing(false);
    }, 300);
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop Overlay */}
      <div
        className={`fixed inset-0 backdrop-blur-xs z-50 transition-opacity duration-300 bg-gradient-to-t from-dark/30 to-dark/60 ${
          isClosing ? "opacity-0" : "opacity-100"
        }`}
        onClick={handleClose}
      ></div>

      {/* Modal Container */}
      <div
        className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-300 ${
          isClosing ? "opacity-0 scale-95" : "opacity-100 scale-100"
        }`}
      >
        <div className="relative max-w-lg w-full bg-dark rounded-2xl overflow-hidden border border-primary/30 shadow-2xl shadow-primary/20">
          {/* Close Button */}
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 z-10 p-1 bg-dark/50 backdrop-blur-sm rounded-full hover:bg-primary/20 transition-all duration-300"
          >
            <X className="text-white w-5 h-5" />
          </button>

          {/* Main Content */}
          <div className="relative">
            {/* Background Image */}
            <div className="relative h-[500px] overflow-hidden">
              <img
                src={img}
                alt="Club Background"
                className="w-full h-full object-cover"
              />

              {/* Content Overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
                {/* Small Tagline */}
                <p className="text-[10px] tracking-[0.2em] text-primary mb-4 uppercase">
                  BE PART OF THE MOMENT
                </p>

                {/* Main Title - CLUB */}
                <h1 className="text-7xl md:text-8xl font-bold text-white mb-4 tracking-wider">
                  CLUB
                </h1>

                {/* Location */}
                <p className="text-xl tracking-[0.2em] text-white mb-6 uppercase">
                  BARCELONA
                </p>

                {/* Divider */}
                <div className="w-16 h-px bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mb-6"></div>

                {/* Awards Section - Commented out but updated if needed */}
                {/* <div className="flex flex-col items-center gap-2 mb-6"> 
                  <div className="flex items-center gap-2">
                    <ThumbsUp className="text-primary w-4 h-4" />
                    <p className="text-[10px] tracking-[0.15em] text-gray-300 uppercase">
                      VOTE FOR US
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="text-primary w-4 h-4" />
                    <p className="text-[10px] tracking-[0.15em] text-gray-300 uppercase">
                      BEST CLUB IN THE WORLD
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="text-primary w-4 h-4" />
                    <p className="text-[10px] tracking-[0.15em] text-gray-300 uppercase">
                      NIGHTLIFE INTERNATIONAL
                    </p>
                  </div>
                </div> */}

                {/* CTA Button */}
                <button
                  onClick={handleClose}
                  className="mt-4 px-8 py-3 bg-primary text-white text-xs tracking-[0.15em] uppercase font-bold hover:bg-primary-dark transition-all duration-300 rounded-lg"
                >
                  ENTER THE CLUB
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default WelcomeModal;
