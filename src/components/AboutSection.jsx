import React from "react";
import aboutimg1 from "../assets/about/about1.png";
import aboutimg2 from "../assets/about/about2.png";

const AboutSection = () => {
  const gradientColor = "#ee3533"; // Updated to primary color

  return (
    <section className="py-12 sm:py-16 md:py-24 px-4 bg-dark relative overflow-hidden">
      {/* Strong Gradient Background with primary color - Responsive sizing */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Radial Gradient from Center */}
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[450px] md:w-[600px] h-[300px] sm:h-[450px] md:h-[600px] rounded-full blur-[60px] sm:blur-[80px] md:blur-[100px]"
          style={{
            background: `radial-gradient(circle, ${gradientColor} 0%, ${gradientColor}80 30%, transparent 70%)`,
            opacity: 0.25,
          }}
        ></div>

        {/* Bright Center Core */}
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[120px] sm:w-[180px] md:w-[250px] h-[120px] sm:h-[180px] md:h-[250px] rounded-full blur-[30px] sm:blur-[40px] md:blur-[50px]"
          style={{ background: gradientColor, opacity: 0.85 }}
        ></div>

        {/* Soft Outer Glow */}
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[250px] sm:w-[380px] md:w-[500px] h-[250px] sm:h-[380px] md:h-[500px] rounded-full blur-[80px] sm:blur-[100px] md:blur-[130px]"
          style={{ background: gradientColor, opacity: 0.12 }}
        ></div>

        {/* Extra Wide Ambient Glow - Hidden on mobile for performance */}
        <div
          className="hidden sm:block absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] md:w-[1200px] h-[800px] md:h-[1200px] rounded-full blur-[120px] md:blur-[160px]"
          style={{ background: gradientColor, opacity: 0.08 }}
        ></div>
      </div>

      <div className="relative z-10 container mx-auto max-w-6xl">
        {/* Header - White Text */}
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <p className="text-[9px] sm:text-[10px] md:text-[11px] tracking-[0.15em] sm:tracking-[0.18em] md:tracking-[0.2em] text-white/50 mb-3 sm:mb-4 uppercase">
            THE EXPERIENCE
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 leading-tight">
            MORE THAN JUST A <span className="text-primary">CLUB</span>
          </h2>
          <div className="w-16 sm:w-20 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent mx-auto mb-6 sm:mb-8"></div>
        </div>

        {/* Featured Image Section */}
        <div className="grid md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 mb-12 sm:mb-14 md:mb-16">
          <div className="relative overflow-hidden rounded-xl group">
            <img
              src={aboutimg1}
              alt="Club Experience"
              className="w-full h-64 sm:h-80 md:h-96 object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/50 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 md:p-6">
              <h3 className="text-white text-base sm:text-lg md:text-xl tracking-wider mb-1 sm:mb-2">
                PREMIUM EXPERIENCE
              </h3>
              <p className="text-white/50 text-xs sm:text-sm">
                State-of-the-art audio and lighting systems
              </p>
            </div>
            <div className="absolute inset-0 border border-white/0 group-hover:border-primary/20 rounded-xl transition-all duration-300 pointer-events-none"></div>
          </div>

          <div className="relative overflow-hidden rounded-xl group">
            <img
              src={aboutimg2}
              alt="Signature Cocktails"
              className="w-full h-64 sm:h-80 md:h-96 object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/50 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 md:p-6">
              <h3 className="text-white text-base sm:text-lg md:text-xl tracking-wider mb-1 sm:mb-2">
                SIGNATURE COCKTAILS
              </h3>
              <p className="text-white/50 text-xs sm:text-sm">
                Expert mixologists crafting unique libations
              </p>
            </div>
            <div className="absolute inset-0 border border-white/0 group-hover:border-primary/20 rounded-xl transition-all duration-300 pointer-events-none"></div>
          </div>
        </div>

        {/* Features Grid - Mobile: 2 columns, Tablet/Desktop: 4 columns */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 lg:gap-8">
          <div className="text-center p-3 sm:p-4 md:p-5 lg:p-6 border border-white/10 hover:border-primary/40 transition-all duration-300 rounded-xl bg-dark/60 backdrop-blur-sm group">
            <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 mx-auto mb-3 sm:mb-4 rounded-full overflow-hidden border border-white/20 group-hover:border-primary/50 transition-all duration-300 bg-dark/30">
              <img
                src={aboutimg1}
                alt="Live Music"
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-[10px] sm:text-xs md:text-sm tracking-[0.1em] sm:tracking-[0.12em] md:tracking-[0.15em] text-white mb-1 sm:mb-2 uppercase">
              LIVE PERFORMANCES
            </h3>
            <p className="text-[8px] sm:text-[9px] md:text-[10px] tracking-[0.08em] sm:tracking-[0.09em] md:tracking-[0.1em] text-white/40 uppercase">
              WORLD-CLASS ARTISTS
            </p>
          </div>

          <div className="text-center p-3 sm:p-4 md:p-5 lg:p-6 border border-white/10 hover:border-primary/40 transition-all duration-300 rounded-xl bg-dark/60 backdrop-blur-sm group">
            <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 mx-auto mb-3 sm:mb-4 rounded-full overflow-hidden border border-white/20 group-hover:border-primary/50 transition-all duration-300 bg-dark/30">
              <img
                src={aboutimg2}
                alt="VIP Access"
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-[10px] sm:text-xs md:text-sm tracking-[0.1em] sm:tracking-[0.12em] md:tracking-[0.15em] text-white mb-1 sm:mb-2 uppercase">
              VIP EXPERIENCE
            </h3>
            <p className="text-[8px] sm:text-[9px] md:text-[10px] tracking-[0.08em] sm:tracking-[0.09em] md:tracking-[0.1em] text-white/40 uppercase">
              EXCLUSIVE ACCESS
            </p>
          </div>

          <div className="text-center p-3 sm:p-4 md:p-5 lg:p-6 border border-white/10 hover:border-primary/40 transition-all duration-300 rounded-xl bg-dark/60 backdrop-blur-sm group">
            <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 mx-auto mb-3 sm:mb-4 rounded-full overflow-hidden border border-white/20 group-hover:border-primary/50 transition-all duration-300 bg-dark/30">
              <img
                src={aboutimg1}
                alt="Premium Drinks"
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-[10px] sm:text-xs md:text-sm tracking-[0.1em] sm:tracking-[0.12em] md:tracking-[0.15em] text-white mb-1 sm:mb-2 uppercase">
              PREMIUM DRINKS
            </h3>
            <p className="text-[8px] sm:text-[9px] md:text-[10px] tracking-[0.08em] sm:tracking-[0.09em] md:tracking-[0.1em] text-white/40 uppercase">
              SIGNATURE LIBATIONS
            </p>
          </div>

          <div className="text-center p-3 sm:p-4 md:p-5 lg:p-6 border border-white/10 hover:border-primary/40 transition-all duration-300 rounded-xl bg-dark/60 backdrop-blur-sm group">
            <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 mx-auto mb-3 sm:mb-4 rounded-full overflow-hidden border border-white/20 group-hover:border-primary/50 transition-all duration-300 bg-dark/30">
              <img
                src={aboutimg2}
                alt="Private Events"
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-[10px] sm:text-xs md:text-sm tracking-[0.1em] sm:tracking-[0.12em] md:tracking-[0.15em] text-white mb-1 sm:mb-2 uppercase">
              PRIVATE EVENTS
            </h3>
            <p className="text-[8px] sm:text-[9px] md:text-[10px] tracking-[0.08em] sm:tracking-[0.09em] md:tracking-[0.1em] text-white/40 uppercase">
              CUSTOMIZED EXPERIENCES
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
