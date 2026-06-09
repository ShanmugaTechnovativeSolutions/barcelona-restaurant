import React, { useState } from "react";

const EventsSection = () => {
  const [activeDay, setActiveDay] = useState("THURSDAY");

  const events = [
    {
      day: "THURSDAY",
      date: "30",
      month: "APR",
      title: "OMNIA NIGHTCLUB",
      description: "PREMIUM NIGHTLIFE EXPERIENCE",
      image:
        "https://images.pexels.com/photos/1389429/pexels-photo-1389429.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      day: "FRIDAY",
      date: "1",
      month: "MAY",
      title: "MAY OWEEKEND",
      subtitle: "DEORRO - CINCO DE MAYO",
      description: "LATIN NIGHT SPECIAL",
      image:
        "https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      day: "SATURDAY",
      date: "2",
      month: "MAY",
      title: "MAY OWEEKEND",
      subtitle: "TIËSTO - CINCO DE MAYO",
      description: "ELECTRONIC DANCE NIGHT",
      image:
        "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      day: "SUNDAY",
      date: "3",
      month: "MAY",
      title: "MAY OWEEKEND",
      subtitle: "PALOMA MAMI - CINCO DE MAYO",
      description: "CLOSING PARTY",
      image:
        "https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
  ];

  const currentEvent = events.find((event) => event.day === activeDay);

  return (
    <section className="relative py-12 sm:py-16 md:py-24 px-4 overflow-hidden bg-dark">
      {/* Centered gradient with primary color - Responsive */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[250px] sm:w-[350px] md:w-[400px] h-[250px] sm:h-[350px] md:h-[400px] rounded-full bg-primary blur-[80px] sm:blur-[100px] md:blur-[120px] opacity-90"></div>
      </div>

      <div className="relative container mx-auto max-w-6xl z-10">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <p className="text-[9px] sm:text-[10px] md:text-[11px] tracking-[0.15em] sm:tracking-[0.18em] md:tracking-[0.2em] text-primary mb-3 sm:mb-4 uppercase font-semibold">
            FEATURED EVENTS
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 leading-tight">
            MAY OWEEKEND
          </h2>
          <div className="w-16 sm:w-20 h-px bg-gradient-to-r from-transparent via-primary to-transparent mx-auto"></div>
        </div>

        {/* Event Display */}
        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 mb-10 sm:mb-12">
          {/* Left Side - Image */}
          <div className="relative overflow-hidden rounded-lg order-1 lg:order-none">
            <img
              src={currentEvent?.image}
              alt={currentEvent?.title}
              className="w-full h-[250px] sm:h-[300px] md:h-[350px] lg:h-[400px] object-cover"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent"></div>
          </div>

          {/* Right Side - Event Info */}
          <div className="flex flex-col justify-center order-2 lg:order-none">
            <div className="mb-4 sm:mb-6">
              <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                <p className="text-4xl sm:text-5xl md:text-6xl font-bold text-primary">
                  {currentEvent?.date}
                </p>
                <div>
                  <p className="text-xs sm:text-sm tracking-[0.15em] sm:tracking-[0.2em] text-gray-300 uppercase">
                    {currentEvent?.month}
                  </p>
                  <p className="text-[10px] sm:text-xs tracking-[0.1em] sm:tracking-[0.15em] text-primary uppercase font-semibold">
                    {currentEvent?.day}
                  </p>
                </div>
              </div>

              <h3 className="text-xl sm:text-2xl md:text-3xl tracking-wider text-white mb-2 uppercase">
                {currentEvent?.title}
              </h3>

              {currentEvent?.subtitle && (
                <p className="text-base sm:text-lg tracking-wide text-primary mb-2 sm:mb-3 font-semibold">
                  {currentEvent?.subtitle}
                </p>
              )}

              <p className="text-sm tracking-wide text-gray-300 mb-4 sm:mb-6">
                {currentEvent?.description}
              </p>

              <button className="px-6 sm:px-8 py-2.5 sm:py-3 bg-primary text-white font-bold hover:shadow-primary-glow-hover transition-all duration-300 rounded-md text-sm sm:text-base w-full sm:w-auto">
                GET TICKETS
              </button>
            </div>
          </div>
        </div>

        {/* Day Navigation - Responsive grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 md:gap-4">
          {events.map((event, index) => (
            <button
              key={index}
              onClick={() => setActiveDay(event.day)}
              className={`p-3 sm:p-4 md:p-5 lg:p-6 text-center transition-all duration-300 rounded-md ${
                activeDay === event.day
                  ? "bg-primary text-white"
                  : "bg-dark/50 backdrop-blur-sm border border-primary/30 text-gray-300 hover:border-primary hover:text-primary"
              }`}
            >
              <p
                className={`text-[8px] sm:text-[10px] md:text-xs tracking-[0.1em] sm:tracking-[0.12em] md:tracking-[0.15em] mb-1 sm:mb-2 ${
                  activeDay === event.day ? "text-white/80" : "text-gray-400"
                }`}
              >
                {event.month}
              </p>
              <p
                className={`text-xl sm:text-2xl md:text-3xl font-bold mb-1 sm:mb-2 ${
                  activeDay === event.day ? "text-white" : "text-white"
                }`}
              >
                {event.date}
              </p>
              <p
                className={`text-[8px] sm:text-[9px] md:text-[10px] tracking-[0.08em] sm:tracking-[0.09em] md:tracking-[0.1em] ${
                  activeDay === event.day ? "text-white/80" : "text-primary"
                }`}
              >
                {event.day}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
