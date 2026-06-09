import React from "react";
import {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Mail,
  Phone,
  MapPin,
  Ticket,
  Shirt,
  Briefcase,
  Shield,
  FileText,
  Cookie,
  FileCheck,
  ChevronRight,
  Crown,
} from "lucide-react";
import club3 from "../assets/club/img3.avif";
import logo from "../assets/logo/logoremove.png";
import logoname from "../assets/logo/logonameremove.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Youtube, href: "#", label: "YouTube" },
  ];

  const joinCommunity = [
    { name: "General Information", icon: Mail, href: "#" },
    { name: "Reservations", icon: Phone, href: "#" },
    { name: "Ticketing support", icon: Ticket, href: "#" },
    { name: "Contact phone number", icon: Phone, href: "#" },
    { name: "Dress code", icon: Shirt, href: "#" },
    { name: "Work with us", icon: Briefcase, href: "#" },
    { name: "Ethics & Compliance Channel", icon: Shield, href: "#" },
  ];

  const legal = [
    { name: "Legal notice", icon: FileText, href: "#" },
    { name: "Privacy policy", icon: FileCheck, href: "#" },
    { name: "Cookies policy", icon: Cookie, href: "#" },
    { name: "Sales terms and conditions", icon: FileCheck, href: "#" },
  ];

  return (
    <footer className="relative rounded-3xl overflow-hidden m-8 md:m-12">
      {/* Gradient Background Behind Image */}
      <div className="absolute inset-0 z-0">
        {/* Main Gradient Background - Updated to use primary color #ee3533 */}
        <div className="absolute inset-0 bg-gradient-to-br from-dark via-primary/20 to-dark"></div>

        {/* Centered Gradient Orb - Updated to use primary color */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[500px] h-[500px] rounded-full bg-primary blur-[120px] opacity-40"></div>
        </div>

        {/* Secondary Gradient Orbs - Updated to use primary color */}
        <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-primary blur-[100px] opacity-20"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-primary blur-[100px] opacity-20"></div>
      </div>

      {/* Background Image */}
      <div className="absolute inset-0 z-0 border-2 border-primary">
        <img
          src={club3}
          alt="Club Background"
          className="w-full h-full object-cover opacity-50"
        />
        {/* Dark Overlay with gradient - Updated to use dark color */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/80 to-dark/70"></div>
      </div>

      {/* Main Footer Content */}
      <div className="relative z-10 pt-16 pb-8 px-4">
        <div className="container mx-auto max-w-7xl">
          {/* Main Footer Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            {/* Brand Column */}
            <div>
              <div className="mb-6">
                {/* Logo Section with Images */}
                <div className="flex items-center gap-3 mb-3">
                  {/* Logo Image */}
                  <img
                    src={logo}
                    alt="Barcelona Logo"
                    className="h-20 w-auto object-contain"
                  />

                  {/* Logo Name Image */}
                  <img
                    src={logoname}
                    alt="Barcelona"
                    className="h-20 w-auto object-contain"
                  />
                </div>

                {/* Optional tagline */}
                <p className="text-[8px] tracking-[0.15em] text-white/40 uppercase mt-2">
                  PREMIUM NIGHTLIFE EXPERIENCE
                </p>
              </div>

              {/* Social Links */}
              <div>
                <p className="text-[10px] tracking-[0.15em] text-primary uppercase mb-3 font-semibold">
                  FOLLOW US
                </p>
                <div className="flex gap-3">
                  {socialLinks.map((social, idx) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={idx}
                        href={social.href}
                        className="w-8 h-8 bg-white/5 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-primary transition-all duration-300 group border border-white/10"
                        aria-label={social.label}
                      >
                        <Icon className="w-4 h-4 text-white/60 group-hover:text-white transition-colors duration-300" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* JOIN OUR COMMUNITY Column */}
            <div>
              <h4 className="text-sm tracking-[0.15em] text-primary uppercase mb-4 font-bold">
                JOIN OUR COMMUNITY
              </h4>
              <ul className="space-y-3">
                {joinCommunity.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <li key={idx}>
                      <a
                        href={item.href}
                        className="group flex items-center gap-2 text-[11px] tracking-wide text-white/60 hover:text-white transition-colors duration-300"
                      >
                        <ChevronRight className="w-3 h-3 text-primary opacity-0 group-hover:opacity-100 transition-all duration-300" />
                        <Icon className="w-3 h-3 text-white/40 group-hover:text-primary transition-colors duration-300" />
                        <span>{item.name}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* INFO AND CONTACT Column */}
            <div>
              <h4 className="text-sm tracking-[0.15em] text-primary uppercase mb-4 font-bold">
                INFO AND CONTACT
              </h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href="#"
                    className="group flex items-start gap-2 text-[11px] tracking-wide text-white/60 hover:text-white transition-colors duration-300"
                  >
                    <MapPin className="w-3 h-3 text-white/40 group-hover:text-primary mt-0.5 flex-shrink-0" />
                    <span>300 W Calaveras blvd Milpitas Ca 95035</span>
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+1234567890"
                    className="group flex items-center gap-2 text-[11px] tracking-wide text-white/60 hover:text-white transition-colors duration-300"
                  >
                    <Phone className="w-3 h-3 text-white/40 group-hover:text-primary" />
                    <span>+34 123 456 789</span>
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:info@club.com"
                    className="group flex items-center gap-2 text-[11px] tracking-wide text-white/60 hover:text-white transition-colors duration-300"
                  >
                    <Mail className="w-3 h-3 text-white/40 group-hover:text-primary" />
                    <span>info@club.com</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* LEGAL Column */}
            <div>
              <h4 className="text-sm tracking-[0.15em] text-primary uppercase mb-4 font-bold">
                LEGAL
              </h4>
              <ul className="space-y-3">
                {legal.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <li key={idx}>
                      <a
                        href={item.href}
                        className="group flex items-center gap-2 text-[11px] tracking-wide text-white/60 hover:text-white transition-colors duration-300"
                      >
                        <ChevronRight className="w-3 h-3 text-primary opacity-0 group-hover:opacity-100 transition-all duration-300" />
                        <Icon className="w-3 h-3 text-white/40 group-hover:text-primary" />
                        <span>{item.name}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
