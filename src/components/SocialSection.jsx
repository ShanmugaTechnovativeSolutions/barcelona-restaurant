import React from "react";
import {
  Clock,
  MapPin,
  Music,
  User,
  Ticket,
  ChevronRight,
  Calendar,
} from "lucide-react";

const EventCard = () => {
  const events = [
    {
      day: "MON",
      date: "04",
      month: "MAY",
      title: "OPIUM",
      subtitle: "MISSION",
      mainEvent: "HOLY SH*T",
      location: "M-M-Y",
      dateDetail: "04th",
      genre: "EDM - HOUSE",
      artists: ["OSRAM SEGRA", "MANUEL BOREL", "MANSHAIL NIGHT"],
      time: "23:30 - 05:00",
      musicType: "EDM",
      buttonText: "HOLY SH*T",
      ticketInfo: "TICKETS & VIP TABLES",
      image:
        "https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      day: "TUE",
      date: "05",
      month: "MAY",
      title: "OPIUM",
      subtitle: "MISSION",
      mainEvent: "BIRTHDAY PARTY",
      location: "VIP LOUNGE",
      dateDetail: "05th",
      genre: "HIP HOP - R&B",
      artists: ["DJ KAYA", "QUEEN BEAT", "MISS M"],
      time: "21:00 - 03:00",
      musicType: "HIP HOP",
      buttonText: "BIRTHDAY PARTY",
      ticketInfo: "FREE ENTRY BEFORE 11PM",
      image:
        "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      day: "WED",
      date: "06",
      month: "MAY",
      title: "OPIUM",
      subtitle: "MISSION",
      mainEvent: "FULL PARTY",
      location: "MAIN ROOM",
      dateDetail: "06th",
      genre: "TECHNO - HOUSE",
      artists: ["CARL COX", "MANDRAKE", "SOLOMUN"],
      time: "22:00 - 06:00",
      musicType: "TECHNO",
      buttonText: "FULL PARTY",
      ticketInfo: "TICKETS & VIP TABLES",
      image:
        "https://images.pexels.com/photos/1389429/pexels-photo-1389429.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      day: "THU",
      date: "07",
      month: "MAY",
      title: "OPIUM",
      subtitle: "MISSION",
      mainEvent: "CORPORATE PARTY",
      location: "BASEMENT",
      dateDetail: "07th",
      genre: "TECHNO - HOUSE",
      artists: ["BORIS BREJCHA", "NINA KRAVIZ", "PAN-POT"],
      time: "23:00 - 05:00",
      musicType: "TECHNO",
      buttonText: "CORPORATE PARTY",
      ticketInfo: "TICKETS & VIP TABLES",
      image:
        "https://images.pexels.com/photos/2608518/pexels-photo-2608518.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      day: "FRI",
      date: "08",
      month: "MAY",
      title: "OPIUM",
      subtitle: "MISSION",
      mainEvent: "ADDICTED",
      location: "ROOFTOP",
      dateDetail: "08th",
      genre: "HOUSE - DEEP",
      artists: ["SOLOMUN", "DIXON", "ÂME"],
      time: "22:00 - 06:00",
      musicType: "HOUSE",
      buttonText: "ADDICTED",
      ticketInfo: "TICKETS & VIP TABLES",
      image:
        "https://images.pexels.com/photos/1756957/pexels-photo-1756957.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      day: "SAT",
      date: "09",
      month: "MAY",
      title: "OPIUM",
      subtitle: "MISSION",
      mainEvent: "MANDRAKE LIVE",
      location: "MAIN ROOM",
      dateDetail: "09th",
      genre: "TECHNO",
      artists: ["MANDRAKE", "CHARLOTTE DE WITTE", "AMELIE LENS"],
      time: "23:00 - 07:00",
      musicType: "TECHNO",
      buttonText: "MANDRAKE LIVE",
      ticketInfo: "TICKETS & VIP TABLES",
      image:
        "https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      day: "SUN",
      date: "10",
      month: "MAY",
      title: "OPIUM",
      subtitle: "MISSION",
      mainEvent: "CLOSING PARTY",
      location: "BEACH CLUB",
      dateDetail: "10th",
      genre: "DEEP HOUSE",
      artists: ["SOLOMUN", "BEDOUIN", "WHO MADE WHO"],
      time: "20:00 - 02:00",
      musicType: "DEEP HOUSE",
      buttonText: "CLOSING PARTY",
      ticketInfo: "TICKETS & VIP TABLES",
      image:
        "https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
  ];

  return (
    <section className="py-20 px-4 bg-dark">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            NEXT EVENTS
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {events.map((event, idx) => (
            <div
              key={idx}
              className="bg-gray-200 rounded-2xl overflow-hidden border border-gray-200 hover:border-primary/50 hover:shadow-[0_0_20px_rgba(238,53,51,0.2)] transition-all duration-300 hover:-translate-y-1"
            >
              {/* Image Section */}
              <div className="relative h-64 rounded-xl overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/70 via-transparent to-transparent"></div>

                {/* Date Badge */}
                <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm rounded-lg px-3 py-1.5 text-center shadow-md">
                  <p className="text-[9px] tracking-[0.2em] text-primary uppercase font-semibold">
                    {event.day}
                  </p>
                  <p className="text-xl font-bold text-gray-900 leading-tight">
                    {event.date}
                  </p>
                  <p className="text-[8px] text-gray-500 uppercase">
                    {event.month}
                  </p>
                </div>
              </div>

              {/* Content Section */}
              <div className="p-4">
                {/* Main Event */}
                <div className="mb-3">
                  <p className="text-lg font-bold text-gray-900 text-center">
                    {event.mainEvent}
                  </p>
                </div>
                {/* Time & Music Type */}
                <div className="flex items-center justify-between mb-4 pt-2 font-bold border-t border-gray-100">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3 h-3 text-primary" />
                    <p className="text-[9px] text-black">{event.time}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Music className="w-3 h-3 text-primary" />
                    <p className="text-[9px] text-black">{event.musicType}</p>
                  </div>
                </div>

                {/* Button */}
                <button className="w-full py-2.5 bg-primary text-white text-[10px] tracking-[0.15em] uppercase font-bold rounded-lg hover:bg-primary-dark transition-all duration-300 flex items-center justify-center gap-2 group">
                  <span>{event.buttonText}</span>
                  <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-300" />
                </button>

                {/* Ticket Info */}
                <p className="text-[8px] tracking-[0.15em] text-gray-400 text-center mt-2 uppercase">
                  {event.ticketInfo}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="px-8 py-3 bg-transparent border-2 border-primary text-primary text-[10px] tracking-[0.2em] uppercase font-bold rounded-full hover:bg-primary hover:text-white transition-all duration-300">
            VIEW ALL EVENTS
          </button>
        </div>
      </div>
    </section>
  );
};

export default EventCard;
