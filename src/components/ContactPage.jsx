import React, { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Instagram,
  Facebook,
  Twitter,
  Youtube,
  Send,
  User,
  MessageSquare,
  CheckCircle,
} from "lucide-react";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 3000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section className="relative min-h-screen py-20 px-4 overflow-hidden bg-dark">
      {/* Centered Gradient Background */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Main Center Glow */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary blur-[120px] opacity-30"></div>

        {/* Secondary Orbs */}
        <div className="absolute top-20 left-20 w-64 h-64 rounded-full bg-primary blur-[100px] opacity-15"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 rounded-full bg-primary blur-[100px] opacity-15"></div>
        <div className="absolute top-1/3 right-1/4 w-40 h-40 rounded-full bg-primary blur-[80px] opacity-10"></div>
      </div>

      <div className="relative z-10 container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            CONTACT <span className="text-primary">US</span>
          </h1>
          <div className="w-20 h-px bg-gradient-to-r from-transparent via-primary to-transparent mx-auto"></div>
        </div>

        <div className="gap-8">
          {/* Contact Form */}
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-white/10">
            <h3 className="text-2xl font-bold text-white mb-2">
              Send us a Message
            </h3>
            <p className="text-white/40 text-sm mb-6">
              We'll get back to you within 24 hours
            </p>

            {isSubmitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <CheckCircle className="w-16 h-16 text-primary mb-4" />
                <h4 className="text-xl font-bold text-white mb-2">
                  Message Sent!
                </h4>
                <p className="text-white/60 text-sm">
                  Thank you for contacting us. We'll respond shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-[10px] tracking-[0.15em] text-white/60 mb-1 uppercase">
                    Your Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white/40" />
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 bg-dark/50 border border-white/10 rounded-lg text-white text-sm focus:border-primary focus:outline-none transition-colors"
                      placeholder="Enter your name"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] tracking-[0.15em] text-white/60 mb-1 uppercase">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white/40" />
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 bg-dark/50 border border-white/10 rounded-lg text-white text-sm focus:border-primary focus:outline-none transition-colors"
                      placeholder="Enter your email"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] tracking-[0.15em] text-white/60 mb-1 uppercase">
                    Subject
                  </label>
                  <div className="relative">
                    <MessageSquare className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white/40" />
                    <input
                      type="text"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 bg-dark/50 border border-white/10 rounded-lg text-white text-sm focus:border-primary focus:outline-none transition-colors"
                      placeholder="Enter subject"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] tracking-[0.15em] text-white/60 mb-1 uppercase">
                    Message
                  </label>
                  <textarea
                    name="message"
                    required
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-dark/50 border border-white/10 rounded-lg text-white text-sm focus:border-primary focus:outline-none transition-colors resize-none"
                    placeholder="Your message..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-primary text-white text-[11px] tracking-[0.2em] uppercase font-bold rounded-lg hover:shadow-primary-glow-hover transition-all duration-300 flex items-center justify-center gap-2 group"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactPage;
