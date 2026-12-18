import React from "react";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Portfolio from "./components/Portfolio";
import AIThinking from "./components/AIThinking";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import TeamLeadership from "./components/TeamLeadership";
import TactileDesk from "./components/TactileDesk";
import CTA from "./components/CTA";
import Navbar from "./components/Navbar";

const Home: React.FC = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <Skills />
      <Experience />
      <Portfolio />
      <AIThinking />
      <TeamLeadership />
      <TactileDesk />
      <CTA />
    </>
  );
};

export default Home;
