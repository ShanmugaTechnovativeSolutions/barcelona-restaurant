import React, { useRef, useState, useEffect } from "react";
import { ChevronDown, Play, Pause } from "lucide-react";
import backgroundVideo from "../assets/video/herosectionvideo.mp4";

const HeroSection = () => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dark">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-70"
        >
          <source src={backgroundVideo} type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Dark Overlay with theme colors */}
        <div className="absolute inset-0 bg-gradient-to-b from-dark/90 via-dark/20 to-dark/40"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/20 to-dark/60"></div>
      </div>

      {/* Video Control Button - Updated with primary color */}
      <button
        onClick={togglePlayPause}
        className="absolute bottom-6 right-4 sm:bottom-24 sm:right-8 z-30 bg-dark/50 backdrop-blur-sm p-2 sm:p-3 rounded-full hover:bg-primary/20 transition-all duration-300 border border-white/20 hover:border-primary"
        aria-label={isPlaying ? "Pause video" : "Play video"}
      >
        {isPlaying ? (
          <Pause className="text-white w-3 h-3 sm:w-4 sm:h-4" />
        ) : (
          <Play className="text-white w-3 h-3 sm:w-4 sm:h-4" />
        )}
      </button>

      {/* Animated Primary Color Orbs - Updated to use primary color */}
      <div className="absolute top-20 left-10 w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 bg-primary/10 rounded-full blur-2xl sm:blur-3xl animate-pulse z-10"></div>
      <div className="absolute bottom-20 right-10 w-40 h-40 sm:w-64 sm:h-64 md:w-80 md:h-80 bg-primary/5 rounded-full blur-2xl sm:blur-3xl animate-pulse-slow z-10"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 sm:w-72 sm:h-72 md:w-96 md:h-96 bg-primary/5 rounded-full blur-2xl sm:blur-3xl z-10"></div>

      {/* Content */}
      <div className="relative z-20 text-center px-4 max-w-5xl mx-auto">
        {/* Small tagline - Updated with primary color glow */}
        <p className="text-[10px] sm:text-[11px] tracking-[0.15em] sm:tracking-[0.2em] text-white mb-4 sm:mb-6 uppercase animate-glow-primary">
          WHERE NIGHTLIFE DREAMS COME ALIVE
        </p>

        {/* Main heading with gradient - Updated to use primary color */}
        <h1 className="text-3xl md:text-6xl font-bold text-white mb-4 sm:mb-6 leading-tight">
          EXPERIENCE THE
          <br />
          <span className="bg-gradient-to-r from-white to-primary bg-clip-text text-transparent">
            ULTIMATE NIGHT OUT
          </span>
        </h1>

        {/* CTA Buttons - Updated with theme colors */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-8 sm:mt-12 justify-center px-4 sm:px-0">
          <a href="/calendar" className="w-full sm:w-auto">
            <button className="w-full sm:w-auto px-5 sm:px-8 py-2.5 sm:py-3 bg-primary text-white font-bold hover:shadow-primary-glow-hover transition-all duration-300 rounded-md text-sm sm:text-base hover:bg-primary-dark">
              TICKETS & VIP TABLES
            </button>
          </a>
          <button className="w-full sm:w-auto px-5 sm:px-8 py-2.5 sm:py-3 border-2 border-white text-white hover:bg-white/10 hover:border-primary hover:text-primary transition-all duration-300 rounded-md text-sm sm:text-base">
            VIEW EVENTS
          </button>
        </div>
      </div>

      {/* Custom CSS with updated theme colors */}
      <style>{`
        @keyframes pulse-slow {
          0%, 100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 0.6;
            transform: scale(1.05);
          }
        }
        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }
        @keyframes glow-primary {
          0%, 100% {
            text-shadow: 0 0 10px rgba(238, 53, 51, 0.3);
          }
          50% {
            text-shadow: 0 0 20px rgba(238, 53, 51, 0.6);
          }
        }
        .animate-glow-primary {
          animation: glow-primary 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default HeroSection;
