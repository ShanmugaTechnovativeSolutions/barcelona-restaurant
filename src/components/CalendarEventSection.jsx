import React, { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  User,
  Mail,
  Phone,
  Calendar as CalendarIcon,
  Users,
  X,
  Ticket,
  Crown,
  MapPin,
  Music,
  Sparkles,
  ArrowRight,
} from "lucide-react";

const CalendarEventsSection = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date(2026, 4));
  const [selectedDates, setSelectedDates] = useState([]);
  const [selectMode, setSelectMode] = useState("single");
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    guests: "2",
  });

  // Generate all events
  const generateAllEvents = () => {
    const eventsData = {};
    const eventTitles = [
      "SUPERSTAR DJ NIGHT",
      "ELECTRIC DREAMS",
      "BEAT EMPIRE",
      "NEON REBELLION",
      "LASER SHOW SPECTACULAR",
      "TROPICAL HOUSE PARTY",
      "TECHNO TEMPLE",
      "DEEP HOUSE SESSION",
      "R&B CARGO",
      "LATIN HEAT",
      "HIP HOP ROYALE",
      "REGGAE SUNSET",
      "ROCK THE CLUB",
      "80S RETRO NIGHT",
      "90S ANTHEMS",
      "EDM CHAOS",
      "TRANCE ENERGY",
      "DRUM AND BASS SHOW",
      "FUTURE BEATS",
      "SOULFUL SUNDAYS",
      "MANDRAKE LIVE",
      "DJ DARKO",
      "QUEEN OF BEATS",
      "INTERNATIONAL ARTIST",
      "SECRET GUEST",
      "MASKED DJ",
      "ALL NIGHT LONG",
      "PURPLE HAZE",
      "MIDNIGHT EXPRESS",
      "SUNRISE SESSION",
      "BEACH PARTY",
    ];

    const eventTypes = [
      "MAIN EVENT",
      "SPECIAL GUEST",
      "AFTER PARTY",
      "LADIES NIGHT",
      "THEME PARTY",
      "LIVE PERFORMANCE",
    ];
    const hosts = [
      "MANDRAKE",
      "BARCELONA",
      "DARKO",
      "JULIANN",
      "BLACK COFFEE",
      "CARL COX",
      "NINA KRAVIZ",
      "SOLOMUN",
    ];
    const locations = [
      "MAIN ROOM",
      "VIP LOUNGE",
      "ROOFTOP TERRACE",
      "BASEMENT",
      "BEACH CLUB",
      "SKY LOUNGE",
      "POOL SIDE",
    ];
    const priceRanges = [
      "$30 - $80",
      "$40 - $100",
      "$50 - $120",
      "$25 - $60",
      "$60 - $150",
      "$35 - $90",
    ];
    const images = [
      "https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=400",
      "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=400",
    ];

    // Generate events for May 1-31, 2026
    for (let day = 1; day <= 31; day++) {
      const dateKey = `2026-05-${String(day).padStart(2, "0")}`;
      const numEvents = Math.floor(Math.random() * 2) + 2;

      eventsData[dateKey] = [];
      for (let i = 0; i < numEvents; i++) {
        eventsData[dateKey].push({
          id: `${dateKey}-${i}`,
          title: eventTitles[Math.floor(Math.random() * eventTitles.length)],
          price: priceRanges[Math.floor(Math.random() * priceRanges.length)],
          host: hosts[Math.floor(Math.random() * hosts.length)],
          time: `${Math.floor(Math.random() * 4) + 8}:00 PM - ${
            Math.floor(Math.random() * 3) + 2
          }:00 AM`,
          type: eventTypes[Math.floor(Math.random() * eventTypes.length)],
          location: locations[Math.floor(Math.random() * locations.length)],
          image: images[Math.floor(Math.random() * images.length)],
          description:
            "Experience an unforgettable night with world-class entertainment and premium service.",
        });
      }
    }

    // Add specific featured events
    eventsData["2026-05-11"] = [
      {
        id: "featured-1",
        title: "HOLY SHIT",
        price: "$40 - $100",
        host: "MANDRAKE",
        time: "10:00 PM - 4:00 AM",
        type: "FEATURED EVENT",
        location: "MAIN ROOM",
        image: images[0],
        description:
          "The biggest party of the month! Special guest performance.",
      },
    ];
    eventsData["2026-05-16"] = [
      {
        id: "featured-2",
        title: "LO VERDADERO",
        price: "$40 - $100",
        host: "MANDRAKE",
        time: "10:00 PM - 4:00 AM",
        type: "LATIN NIGHT",
        location: "MAIN ROOM",
        image: images[1],
        description: "Latin night special with live percussion!",
      },
      {
        id: "featured-3",
        title: "JUST OPIUM",
        price: "$40 - $100",
        host: "OPIUM",
        time: "11:00 PM - 5:00 AM",
        type: "AFTER PARTY",
        location: "BASEMENT",
        image: images[0],
        description: "After hours party continues till sunrise!",
      },
    ];
    eventsData["2026-05-25"] = [
      {
        id: "featured-4",
        title: "MANDRAKE LIVE",
        price: "$50 - $150",
        host: "MANDRAKE",
        time: "9:00 PM - 3:00 AM",
        type: "LIVE PERFORMANCE",
        location: "MAIN ROOM",
        image: images[1],
        description: "Live DJ set from world-renowned artist!",
      },
    ];

    return eventsData;
  };

  const allEventsData = generateAllEvents();

  // Get all events for initial display
  const getAllEvents = () => {
    const allEvents = [];
    Object.keys(allEventsData).forEach((date) => {
      allEventsData[date].forEach((event) => {
        allEvents.push({ ...event, date });
      });
    });
    return allEvents.sort((a, b) => a.date.localeCompare(b.date));
  };

  const [events, setEvents] = useState(allEventsData);
  const [displayEvents, setDisplayEvents] = useState(getAllEvents());
  const [showAllEvents, setShowAllEvents] = useState(true);

  const monthNames = [
    "JANUARY",
    "FEBRUARY",
    "MARCH",
    "APRIL",
    "MAY",
    "JUNE",
    "JULY",
    "AUGUST",
    "SEPTEMBER",
    "OCTOBER",
    "NOVEMBER",
    "DECEMBER",
  ];
  const weekDays = ["MO", "TU", "WE", "TH", "FR", "SA", "SU"];

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const startingDayOfWeek = firstDay.getDay() || 7;
    const days = [];

    for (let i = startingDayOfWeek - 1; i > 0; i--) {
      const prevDate = new Date(year, month, -i + 1);
      days.push({
        date: prevDate,
        isCurrentMonth: false,
        dateStr: prevDate.toISOString().split("T")[0],
      });
    }
    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(year, month, i);
      days.push({
        date: date,
        isCurrentMonth: true,
        dateStr: date.toISOString().split("T")[0],
      });
    }
    const remainingDays = 42 - days.length;
    for (let i = 1; i <= remainingDays; i++) {
      const nextDate = new Date(year, month + 1, i);
      days.push({
        date: nextDate,
        isCurrentMonth: false,
        dateStr: nextDate.toISOString().split("T")[0],
      });
    }
    return days;
  };

  const days = getDaysInMonth(currentMonth);

  const handleDateClick = (day) => {
    const dateStr = day.dateStr;
    let newSelectedDates;

    if (selectMode === "single") {
      newSelectedDates = [dateStr];
      setSelectedDates([dateStr]);
      if (events[dateStr]) {
        setDisplayEvents(
          events[dateStr].map((event) => ({ ...event, date: dateStr }))
        );
      } else {
        setDisplayEvents([]);
      }
      setShowAllEvents(false);
    } else {
      if (selectedDates.includes(dateStr)) {
        newSelectedDates = selectedDates.filter((d) => d !== dateStr);
      } else {
        newSelectedDates = [...selectedDates, dateStr];
      }
      setSelectedDates(newSelectedDates);

      if (newSelectedDates.length > 0) {
        const filteredEvents = [];
        newSelectedDates.forEach((date) => {
          if (events[date]) {
            events[date].forEach((event) => {
              filteredEvents.push({ ...event, date });
            });
          }
        });
        setDisplayEvents(filteredEvents);
      } else {
        setDisplayEvents(getAllEvents());
        setShowAllEvents(true);
      }
    }
  };

  const showAllEventsHandler = () => {
    setSelectedDates([]);
    setDisplayEvents(getAllEvents());
    setShowAllEvents(true);
  };

  const isDateSelected = (dateStr) => selectedDates.includes(dateStr);
  const hasEventOnDate = (dateStr) =>
    events[dateStr] && events[dateStr].length > 0;

  const changeMonth = (increment) => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() + increment)
    );
  };

  const handleBookEvent = (event) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    alert(
      `Booking confirmed for ${selectedEvent?.title} on ${selectedEvent?.date}!`
    );
    setIsModalOpen(false);
    setSelectedEvent(null);
    setFormData({ name: "", email: "", phone: "", guests: "2" });
  };

  return (
    <>
      <section className="relative py-16 px-4 overflow-hidden bg-dark">
        {/* Gradient Background - Updated to primary color */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-40 left-96 w-[400px] h-[400px] rounded-full bg-primary blur-[120px] opacity-80"></div>
          <div className="absolute bottom-0 right-0 w-[300px] h-[300px] rounded-full bg-primary blur-[100px] opacity-20"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary blur-[120px] opacity-10"></div>
        </div>

        <div className="relative z-10 container mx-auto max-w-8xl">
          {/* Hero Banner */}
          <div className="relative mb-12 rounded-2xl overflow-hidden">
            <div className="absolute inset-0">
              <img
                src="https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Event Banner"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-dark via-dark/80 to-transparent"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-dark/90"></div>
            </div>
            <div className="relative p-8 md:p-12">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-5 h-5 text-primary" />
                  <p className="text-[10px] tracking-[0.2em] text-primary uppercase font-semibold">
                    MAY 2026
                  </p>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
                  UPCOMING
                  <span className="block text-primary">EVENTS & PARTIES</span>
                </h1>
                <p className="text-white/60 text-sm mb-6 max-w-lg">
                  Discover the hottest events, book your tickets, and experience
                  the ultimate nightlife with world-class DJs and unforgettable
                  vibes.
                </p>
                <div className="flex gap-4">
                  <button
                    onClick={showAllEventsHandler}
                    className="px-6 py-2 bg-primary text-white text-xs tracking-[0.15em] uppercase font-bold rounded-lg hover:shadow-primary-glow-hover transition-all duration-300"
                  >
                    VIEW ALL EVENTS
                  </button>
                  <button className="px-6 py-2 border border-white/20 text-white text-xs tracking-[0.15em] uppercase rounded-lg hover:border-primary hover:text-primary transition-all duration-300 flex items-center gap-1">
                    GET TICKETS <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Calendar Header */}
          <div className="text-center mb-6">
            <p className="text-[10px] tracking-[0.3em] text-primary uppercase font-bold mb-2">
              EVENT CALENDAR
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
              SELECT YOUR DATE
            </h2>
            <p className="text-white/40 text-xs">
              Click on any date to see events for that day
            </p>
          </div>

          {/* Select Mode Toggle */}
          <div className="flex justify-center gap-4 mb-6">
            <button
              onClick={() => setSelectMode("single")}
              className={`px-5 py-1.5 text-[9px] tracking-[0.15em] uppercase rounded-full transition-all duration-300 ${
                selectMode === "single"
                  ? "bg-primary text-white"
                  : "bg-white/5 text-white/60 border border-white/10 hover:border-primary"
              }`}
            >
              Single Day
            </button>
            <button
              onClick={() => setSelectMode("multiple")}
              className={`px-5 py-1.5 text-[9px] tracking-[0.15em] uppercase rounded-full transition-all duration-300 ${
                selectMode === "multiple"
                  ? "bg-primary text-white"
                  : "bg-white/5 text-white/60 border border-white/10 hover:border-primary"
              }`}
            >
              Multiple Days
            </button>
          </div>

          {/* Calendar */}
          <div className="max-w-md mx-auto mb-8">
            <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-4">
              <div className="flex justify-between items-center mb-4">
                <button
                  onClick={() => changeMonth(-1)}
                  className="p-1.5 rounded-full bg-white/5 hover:bg-primary/20 transition"
                >
                  <ChevronLeft className="w-4 h-4 text-white" />
                </button>
                <h3 className="text-white font-semibold text-sm">
                  {monthNames[currentMonth.getMonth()]}{" "}
                  {currentMonth.getFullYear()}
                </h3>
                <button
                  onClick={() => changeMonth(1)}
                  className="p-1.5 rounded-full bg-white/5 hover:bg-primary/20 transition"
                >
                  <ChevronRight className="w-4 h-4 text-white" />
                </button>
              </div>

              <div className="grid grid-cols-7 gap-1 mb-2">
                {weekDays.map((day) => (
                  <div key={day} className="text-center">
                    <p className="text-[8px] text-primary">{day}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1">
                {days.map((day, index) => {
                  const isSelected = isDateSelected(day.dateStr);
                  const hasEvent = hasEventOnDate(day.dateStr);
                  return (
                    <button
                      key={index}
                      onClick={() => handleDateClick(day)}
                      className={`relative py-2 text-center rounded-lg transition-all duration-300 text-xs ${
                        !day.isCurrentMonth ? "opacity-30" : "cursor-pointer"
                      } ${
                        isSelected
                          ? "bg-primary text-white"
                          : "hover:bg-white/10 text-white/80"
                      }`}
                    >
                      {day.date.getDate()}
                      {hasEvent && (
                        <div
                          className={`absolute bottom-0.5 left-1/2 transform -translate-x-1/2 w-1 h-1 rounded-full ${
                            isSelected ? "bg-white" : "bg-primary"
                          }`}
                        ></div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Selected Dates Indicator */}
          {!showAllEvents && selectedDates.length > 0 && (
            <div className="text-center mb-6">
              <p className="text-white/60 text-xs">
                Showing events for:{" "}
                <span className="text-primary">{selectedDates.join(", ")}</span>
              </p>
              <button
                onClick={showAllEventsHandler}
                className="text-[8px] text-white/40 hover:text-primary mt-1"
              >
                SHOW ALL EVENTS
              </button>
            </div>
          )}

          {showAllEvents && (
            <div className="text-center mb-6">
              <p className="text-white/60 text-xs">
                Showing <span className="text-primary">ALL EVENTS</span> for May
                2026
              </p>
            </div>
          )}

          {/* Events Cards Grid */}
          {displayEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
              {displayEvents.slice(0, 30).map((event, idx) => (
                <div
                  key={idx}
                  className="group bg-gradient-to-b from-white/5 to-dark/80 backdrop-blur-sm rounded-xl border border-white/10 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                >
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/50 to-transparent"></div>
                    <div className="absolute top-3 left-3 px-2 py-0.5 bg-primary/80 rounded text-[8px] font-bold text-white">
                      {event.type}
                    </div>
                  </div>

                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-base font-bold text-white line-clamp-1">
                        {event.title}
                      </h4>
                      <div className="px-2 py-0.5 bg-primary/20 rounded flex-shrink-0 ml-2">
                        <p className="text-[9px] font-bold text-primary">
                          {event.price}
                        </p>
                      </div>
                    </div>
                    <div className="space-y-1.5 mb-3">
                      <div className="flex items-center gap-1.5">
                        <CalendarIcon className="w-3 h-3 text-primary" />
                        <p className="text-[9px] text-white/60">{event.date}</p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3 h-3 text-primary" />
                        <p className="text-[9px] text-white/60">{event.time}</p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3 h-3 text-primary" />
                        <p className="text-[9px] text-white/60">
                          {event.location}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <User className="w-3 h-3 text-primary" />
                        <p className="text-[9px] text-white/60">
                          Hosted by: {event.host}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleBookEvent(event)}
                      className="w-full py-2 text-[8px] tracking-[0.15em] text-white uppercase border border-white/20 rounded-lg hover:bg-primary hover:border-primary transition-all duration-300 flex items-center justify-center gap-1"
                    >
                      <Ticket className="w-3 h-3" />
                      BOOK NOW
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Music className="w-12 h-12 text-white/20 mx-auto mb-3" />
              <p className="text-white/40 text-sm">
                No events scheduled for selected date
              </p>
              <p className="text-white/20 text-xs mt-1">
                Try selecting another date or view all events
              </p>
              <button
                onClick={showAllEventsHandler}
                className="mt-4 px-6 py-2 bg-primary text-white text-xs rounded-lg"
              >
                VIEW ALL EVENTS
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Booking Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-dark/80 backdrop-blur-md"
            onClick={() => setIsModalOpen(false)}
          ></div>
          <div className="relative bg-gradient-to-b from-gray-900 to-dark rounded-2xl max-w-md w-full p-6 border border-primary/30 shadow-2xl animate-modal-pop">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 p-1 rounded-full hover:bg-white/10"
            >
              <X className="w-5 h-5 text-white/60" />
            </button>
            <div className="text-center mb-6">
              <Crown className="w-10 h-10 text-primary mx-auto mb-3" />
              <h3 className="text-xl font-bold text-white mb-2">
                BOOK YOUR TABLE
              </h3>
              <p className="text-[10px] text-primary uppercase">
                {selectedEvent?.title}
              </p>
              <p className="text-[9px] text-white/40 mt-1">
                {selectedEvent?.date} • {selectedEvent?.time}
              </p>
            </div>
            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div>
                <label className="block text-[9px] text-white/60 mb-1 uppercase">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white/40" />
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-primary focus:outline-none"
                    placeholder="Enter your name"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[9px] text-white/60 mb-1 uppercase">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white/40" />
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-primary focus:outline-none"
                    placeholder="Enter your email"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[9px] text-white/60 mb-1 uppercase">
                  Phone Number
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white/40" />
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-primary focus:outline-none"
                    placeholder="Enter your phone"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[9px] text-white/60 mb-1 uppercase">
                  Number of Guests
                </label>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white/40" />
                  <select
                    value={formData.guests}
                    onChange={(e) =>
                      setFormData({ ...formData, guests: e.target.value })
                    }
                    className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-primary focus:outline-none"
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="5">5 Guests</option>
                    <option value="6">6+ Guests</option>
                  </select>
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-primary text-white text-[11px] tracking-[0.2em] uppercase font-bold rounded-lg hover:shadow-primary-glow-hover transition-all duration-300 mt-4"
              >
                CONFIRM BOOKING
              </button>
            </form>
          </div>
        </div>
      )}

      <style>{`
        @keyframes modal-pop {
          0% { opacity: 0; transform: scale(0.95); }
          100% { opacity: 1; transform: scale(1); }
        }
        .animate-modal-pop { animation: modal-pop 0.3s ease-out; }
        .line-clamp-1 {
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </>
  );
};

export default CalendarEventsSection;
