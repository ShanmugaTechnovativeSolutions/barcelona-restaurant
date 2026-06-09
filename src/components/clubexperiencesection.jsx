import React, { useState, useEffect, useRef } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Volume2,
  Lightbulb,
  Star,
  Headphones,
  Martini,
  Mic,
  Crown,
} from "lucide-react";
import club1 from "../assets/club/img1.avif";
import club2 from "../assets/club/img2.avif";
import club3 from "../assets/club/img3.avif";

const ClubExperienceSection = () => {
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovering, setIsHovering] = useState(false);
  const scrollContainerRef = useRef(null);
  const animationRef = useRef(null);
  const scrollSpeed = 1;

  const clubExperiences = [
    {
      id: 1,
      title: "PREMIUM SOUND SYSTEM",
      description:
        "State-of-the-art Funktion-One sound system with 36,000 watts of pure power.",
      image: club1,
      icon: Volume2,
      features: ["36,000 WATTS POWER", "32 PROFESSIONAL SPEAKERS"],
    },
    {
      id: 2,
      title: "LIGHTING SPECTACULAR",
      description:
        "500+ moving heads, laser shows, and LED video walls create visual masterpiece.",
      image: club3,
      icon: Lightbulb,
      features: ["500+ MOVING HEADS", "LASER SHOW SYSTEM"],
    },
    {
      id: 3,
      title: "VIP EXPERIENCE",
      description:
        "Private tables, bottle service, and dedicated hosts for exclusive access.",
      image:
        "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=800",
      icon: Crown,
      features: ["PRIVATE TABLES", "BOTTLE SERVICE"],
    },
    {
      id: 4,
      title: "WORLD-CLASS DJs",
      description:
        "International headliners and emerging talents every weekend.",
      image:
        "https://images.unsplash.com/photo-1536935338788-846bb9981813?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      icon: Headphones,
      features: ["INTERNATIONAL ARTISTS", "WEEKLY GUEST DJs"],
    },
    {
      id: 5,
      title: "SIGNATURE COCKTAILS",
      description: "Award-winning cocktails crafted by master mixologists.",
      image:
        "https://images.unsplash.com/photo-1514361892635-6b07e31e75f9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      icon: Martini,
      features: ["AWARD-WINNING MENU", "CRAFT INGREDIENTS"],
    },
    {
      id: 6,
      title: "LIVE PERFORMANCES",
      description: "Live bands, vocalists, and special dance performances.",
      image: club2,
      icon: Mic,
      features: ["LIVE BANDS", "VOCALISTS"],
    },
  ];

  const infiniteCards = [
    ...clubExperiences,
    ...clubExperiences,
    ...clubExperiences,
  ];

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;

    const autoScroll = () => {
      if (isAutoPlaying && !isHovering) {
        const currentScroll = scrollContainer.scrollLeft;
        const maxScroll =
          scrollContainer.scrollWidth - scrollContainer.clientWidth;

        if (currentScroll >= maxScroll - 100) {
          const cardWidth = 340;
          const gap = 24;
          const secondSetStart = clubExperiences.length * (cardWidth + gap);
          scrollContainer.scrollLeft = secondSetStart;
        } else {
          scrollContainer.scrollLeft += scrollSpeed;
        }
      }
      animationRef.current = requestAnimationFrame(autoScroll);
    };

    animationRef.current = requestAnimationFrame(autoScroll);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isAutoPlaying, isHovering, clubExperiences.length]);

  const handlePrev = () => {
    const scrollContainer = scrollContainerRef.current;
    if (scrollContainer) {
      scrollContainer.scrollLeft -= 360;
      if (!isAutoPlaying) {
        setIsAutoPlaying(false);
      }
    }
  };

  const handleNext = () => {
    const scrollContainer = scrollContainerRef.current;
    if (scrollContainer) {
      scrollContainer.scrollLeft += 360;
      if (!isAutoPlaying) {
        setIsAutoPlaying(false);
      }
    }
  };

  const toggleAutoPlay = () => {
    setIsAutoPlaying(!isAutoPlaying);
  };

  return (
    <section className="py-24 px-4 bg-dark relative overflow-hidden">
      {/* Primary Color Gradient Background */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Main Center Gradient */}
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[80px]"
          style={{ background: "#ee3533", opacity: 0.95 }}
        ></div>

        {/* Secondary Layer */}
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full blur-[100px]"
          style={{ background: "#ee3533", opacity: 0.15 }}
        ></div>

        {/* Outer Layer */}
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] rounded-full blur-[120px]"
          style={{ background: "#ee3533", opacity: 0.1 }}
        ></div>

        {/* Center Bright Spot */}
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] rounded-full blur-[40px]"
          style={{ background: "#ee3533", opacity: 0.35 }}
        ></div>
      </div>

      <div className="relative z-10 container mx-auto max-w-screen">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-[11px] tracking-[0.2em] text-white/60 mb-4 uppercase">
            THE ULTIMATE NIGHTLIFE
          </p>
          <h2 className="heading-lg text-white mb-6">CLUB EXPERIENCE</h2>
          <div className="w-20 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent mx-auto"></div>
        </div>

        {/* Carousel Container */}
        <div
          className="relative"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          {/* Top Right Controls */}
          <div className="absolute -top-16 right-0 flex gap-3 z-20">
            <button
              onClick={handlePrev}
              className="p-2 bg-dark/80 backdrop-blur-sm border border-white/10 hover:border-primary hover:bg-primary/10 transition-all duration-300 rounded-lg"
            >
              <ChevronLeft className="text-white/80 hover:text-primary w-5 h-5 transition-colors" />
            </button>
            <button
              onClick={toggleAutoPlay}
              className="p-2 bg-dark/80 backdrop-blur-sm border border-white/10 hover:border-primary hover:bg-primary/10 transition-all duration-300 rounded-lg"
            >
              {isAutoPlaying ? (
                <Pause className="text-white/80 hover:text-primary w-5 h-5 transition-colors" />
              ) : (
                <Play className="text-white/80 hover:text-primary w-5 h-5 transition-colors" />
              )}
            </button>
            <button
              onClick={handleNext}
              className="p-2 bg-dark/80 backdrop-blur-sm border border-white/10 hover:border-primary hover:bg-primary/10 transition-all duration-300 rounded-lg"
            >
              <ChevronRight className="text-white/80 hover:text-primary w-5 h-5 transition-colors" />
            </button>
          </div>

          {/* Horizontal Scrolling Cards */}
          <div
            ref={scrollContainerRef}
            className="overflow-x-auto"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              WebkitOverflowScrolling: "touch",
            }}
          >
            <div className="flex gap-6 pb-4">
              {infiniteCards.map((experience, idx) => {
                const IconComponent = experience.icon;
                return (
                  <div
                    key={`${experience.id}-${idx}`}
                    className="w-[340px] flex-shrink-0"
                  >
                    <div className="bg-dark/80 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:border-primary/50 transition-all duration-300 h-full flex flex-col">
                      {/* Image Section */}
                      <div className="h-[500px] w-full overflow-hidden bg-gray-900">
                        <img
                          src={experience.image}
                          alt={experience.title}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Content Section */}
                      <div className="p-5 flex flex-col flex-grow">
                        {/* Icon and Title */}
                        <div className="flex items-center gap-3 mb-3">
                          <div className="p-1.5 bg-primary/10 rounded-lg">
                            <IconComponent className="text-primary w-5 h-5" />
                          </div>
                          <h3 className="text-sm tracking-wider text-white uppercase font-bold">
                            {experience.title}
                          </h3>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .overflow-x-auto::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default ClubExperienceSection;
