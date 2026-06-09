import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { X, Ticket, Crown, Utensils } from "lucide-react";
import logo from "../assets/logo/logoremove.png";
import logoname from "../assets/logo/logonameremove.png";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigation = (path) => {
    navigate(path);
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const menuItems = [
    { name: "HOME", path: "/" },
    { name: "CALENDAR", path: "/calendar" },
    { name: "RESTAURANT", path: "/restaurant" },
    { name: "VIP", path: "/vip" },
    { name: "GUEST LIST", path: "/guest-list" },
    { name: "CONTACT", path: "/contact" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <nav
        className={`fixed w-full z-50 transition-all duration-500 ${
          scrolled
            ? "bg-dark/90 backdrop-blur-xl shadow-[0_0_30px_rgba(238,53,51,0.15)]"
            : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex justify-between items-center py-4">
            {/* Left side - Menu Icon + Logo */}
            <div className="flex items-center gap-3">
              {/* Menu Bar Icon - Visible on all screens */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="relative group w-11 h-11 flex items-center justify-center rounded-full border-white/10 border transition-all duration-300 shadow-lg hover:border-primary"
                aria-label="Menu"
              >
                {!isMenuOpen ? (
                  <div className="space-y-1.5 w-5">
                    <span className="block w-5 h-px bg-white transform transition-all duration-300 group-hover:w-4"></span>
                    <span className="block w-3 h-px bg-white transform transition-all duration-300 group-hover:w-5"></span>
                    <span className="block w-4 h-px bg-white transform transition-all duration-300 group-hover:w-3"></span>
                  </div>
                ) : (
                  <X size={18} className="text-primary animate-spin-once" />
                )}
              </button>

              {/* Logo Section with Images */}
              <button
                onClick={() => handleNavigation("/")}
                className="flex items-center gap-3 ml-6 transition-opacity hover:opacity-80"
              >
                {/* Logo Image */}
                <img
                  src={logo}
                  alt="Barcelona Logo"
                  className="h-8 w-auto object-contain"
                />

                <img
                  src={logoname}
                  alt="Barcelona"
                  className="hidden md:block h-12 w-auto object-contain rounded-xl"
                />

                {/* Mobile text fallback (optional - if you want to keep text on mobile) */}
                <span className="md:hidden text-lg font-bold text-white tracking-wider">
                  BAR<span className="text-primary">CELONA</span>
                </span>
              </button>
            </div>

            {/* Right side - Action Buttons */}
            <div className="hidden md:flex items-center gap-10">
              <button
                onClick={() => handleNavigation("/guest-list")}
                className="group relative px-4 py-2 text-[10px] tracking-[0.15em] text-dark uppercase transition-all duration-300 rounded-full overflow-hidden bg-white hover:bg-primary hover:text-white"
              >
                <span className="relative z-10 flex items-center gap-1">
                  <Ticket size={12} />
                  TICKETS
                </span>
              </button>

              <button
                onClick={() => handleNavigation("/vip")}
                className="group relative px-4 py-2 text-[10px] tracking-[0.15em] text-dark uppercase transition-all duration-300 rounded-full overflow-hidden bg-white hover:bg-primary hover:text-white"
              >
                <span className="relative z-10 flex items-center gap-1">
                  <Crown size={12} />
                  VIP TABLES
                </span>
              </button>
              <button
                onClick={() => handleNavigation("/restaurant")}
                className="px-4 py-2 text-[9px] tracking-[0.15em] text-white uppercase bg-primary hover:bg-primary-dark transition-all duration-300 rounded-full flex items-center gap-1 shadow-lg shadow-primary/20"
              >
                <Utensils size={12} />
                RESTAURANT BOOKING
              </button>
            </div>

            {/* Mobile right button */}
            <div className="flex md:hidden gap-1">
              <button
                onClick={() => handleNavigation("/guest-list")}
                className="px-3 py-1.5 text-[7px] tracking-[0.15em] text-white uppercase bg-primary rounded-full flex items-center gap-1"
              >
                <Ticket size={10} />
                BOOK
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Side Menu Overlay - Slides from left when menu icon is clicked */}
      <div
        className={`fixed top-0 left-0 h-full w-full z-50 transition-all duration-500 ease-in-out ${
          isMenuOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-dark/80 backdrop-blur-sm"
          onClick={() => setIsMenuOpen(false)}
        ></div>

        {/* Side Menu Panel - Slides from left */}
        <div
          className={`absolute top-0 left-0 h-full w-80 md:w-96 bg-dark/95 backdrop-blur-xl border-r border-white/10 shadow-2xl transform transition-all duration-500 ease-out ${
            isMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {/* Menu Header with Images */}
          <div className="flex justify-between items-center p-6 border-b border-white/10">
            <div className="flex items-center gap-2">
              <img
                src={logo}
                alt="Barcelona Logo"
                className="h-14 w-auto object-contain"
              />
              <img
                src={logoname}
                alt="Barcelona"
                className="h-14 w-auto object-contain"
              />
            </div>
            <button
              onClick={() => setIsMenuOpen(false)}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-white/5 hover:bg-primary/20 transition-all duration-300"
            >
              <X size={16} className="text-white" />
            </button>
          </div>

          {/* Menu Items */}
          <div className="p-6 space-y-2">
            {menuItems.map((item, index) => (
              <button
                key={index}
                onClick={() => handleNavigation(item.path)}
                className={`w-full text-left px-4 py-3 text-[13px] tracking-[0.2em] uppercase rounded-xl transition-all duration-300 ${
                  isActive(item.path)
                    ? "bg-primary/20 text-primary border border-primary/30"
                    : "text-white/70 hover:text-white hover:bg-white/5"
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* Menu Footer */}
          <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-white/10">
            <div className="flex justify-center gap-4 mb-4">
              <a
                href="#"
                className="text-[9px] tracking-[0.2em] text-white/40 hover:text-primary uppercase"
              >
                INSTAGRAM
              </a>
              <a
                href="#"
                className="text-[9px] tracking-[0.2em] text-white/40 hover:text-primary uppercase"
              >
                FACEBOOK
              </a>
              <a
                href="#"
                className="text-[9px] tracking-[0.2em] text-white/40 hover:text-primary uppercase"
              >
                TWITTER
              </a>
            </div>
            <p className="text-[7px] tracking-[0.2em] text-white/20 uppercase text-center">
              © 2024 BARCELONA • ALL RIGHTS RESERVED
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin-once {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(90deg); }
        }
        .animate-spin-once {
          animation: spin-once 0.3s ease-out;
        }
      `}</style>
    </>
  );
};

export default Navigation;
