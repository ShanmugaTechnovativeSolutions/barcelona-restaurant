import React, { useState } from "react";

const GuestListSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    guests: "2",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("You have been added to the guest list!");
    setFormData({ name: "", email: "", guests: "2" });
  };

  return (
    <section className="relative py-24 px-4 overflow-hidden bg-dark">
      {/* Decent Gradient Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary blur-[120px] opacity-40"></div>
        <div className="absolute top-0 left-0 w-[300px] h-[300px] rounded-full bg-primary blur-[100px] opacity-10"></div>
        <div className="absolute bottom-0 right-0 w-[300px] h-[300px] rounded-full bg-primary blur-[100px] opacity-10"></div>
      </div>

      <div className="relative container mx-auto max-w-4xl z-10">
        <div className="text-center mb-12">
          <p className="text-[11px] tracking-[0.2em] text-primary mb-4 uppercase font-semibold">
            JOIN THE EXCLUSIVE LIST
          </p>
          <h2 className="heading-lg text-white mb-6">OFFICIAL GUEST LIST</h2>
          <div className="w-20 h-px bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mb-8"></div>
          <p className="text-sm tracking-wide text-gray-300 max-w-2xl mx-auto">
            GET PRIORITY ENTRY AND EXCLUSIVE ACCESS TO VIP AREAS
          </p>
        </div>

        <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-6">
          <input
            type="text"
            placeholder="YOUR NAME"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            className="w-full px-6 py-3 bg-dark/60 backdrop-blur-sm border border-white/10 text-white placeholder-gray-500 focus:border-primary focus:outline-none transition-all duration-300 text-sm tracking-wide rounded-lg"
          />
          <input
            type="email"
            placeholder="YOUR EMAIL"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            required
            className="w-full px-6 py-3 bg-dark/60 backdrop-blur-sm border border-white/10 text-white placeholder-gray-500 focus:border-primary focus:outline-none transition-all duration-300 text-sm tracking-wide rounded-lg"
          />
          <select
            value={formData.guests}
            onChange={(e) =>
              setFormData({ ...formData, guests: e.target.value })
            }
            className="w-full px-6 py-3 bg-dark/60 backdrop-blur-sm border border-white/10 text-white focus:border-primary focus:outline-none transition-all duration-300 text-sm tracking-wide rounded-lg cursor-pointer"
          >
            <option value="1">1 GUEST</option>
            <option value="2">2 GUESTS</option>
            <option value="3">3 GUESTS</option>
            <option value="4">4 GUESTS</option>
            <option value="5">5+ GUESTS</option>
          </select>
          <button
            type="submit"
            className="w-full py-3 bg-primary text-white font-bold tracking-[0.15em] text-sm uppercase hover:shadow-primary-glow-hover transition-all duration-300 rounded-lg"
          >
            JOIN GUEST LIST
          </button>
        </form>
      </div>
    </section>
  );
};

export default GuestListSection;
