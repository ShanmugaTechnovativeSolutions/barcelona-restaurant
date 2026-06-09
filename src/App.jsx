import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation";
import HeroSection from "./components/Herosection";
import AboutSection from "./components/AboutSection";
import DrinksSection from "./components/DrinksSection";
import EventsSection from "./components/EventSection";
import GuestListSection from "./components/GuestListSection";
import ClubExperienceSection from "./components/clubexperiencesection";
import WelcomeModal from "./components/WelcomeModal";
import Footer from "./components/Footer";
import SocialSection from "./components/SocialSection";
import CalendarEventSection from "./components/CalendarEventSection";
import ContactPage from "./components/ContactPage";
import Restaurant from "./components/Restaurant"; // Import the new Restaurant component

// Home Page Component
const HomePage = () => {
  return (
    <>
      <div id="hero">
        <HeroSection />
      </div>
      {/* <div id="drinks">
        <DrinksSection />
      </div> */}
      <div id="club">
        <AboutSection />
      </div>
      <div id="events">
        <EventsSection />
      </div>
      {/* <div id="restaurant">
        <DrinksSection />
      </div> */}
      <div id="vip">
        <ClubExperienceSection />
      </div>
      <SocialSection />
      <div id="guest-list">
        <GuestListSection />
      </div>
    </>
  );
};

function App() {
  return (
    <Router>
      <div className="bg-black">
        <WelcomeModal />
        <Navigation />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/calendar" element={<CalendarEventSection />} />
          {/* Updated Restaurant route to use the new component */}
          <Route path="/restaurant" element={<Restaurant />} />
          <Route path="/vip" element={<ClubExperienceSection />} />
          <Route path="/guest-list" element={<GuestListSection />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
