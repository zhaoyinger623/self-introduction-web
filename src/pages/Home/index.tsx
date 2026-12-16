import React from "react";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Portfolio from "./components/Portfolio";
import AIThinking from "./components/AIThinking";
import Experience from "./components/Experience";
import First90Days from "./components/First90Days";
import Skills from "./components/Skills";
import TeamLeadership from "./components/TeamLeadership";
import TactileDesk from "./components/TactileDesk";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import illusRoadmap from "../../assets/illus-roadmap.jpg";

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
      <First90Days illustrationSrc={illusRoadmap} />
      <TeamLeadership />
      <TactileDesk />
      <CTA />
      <Footer />
    </>
  );
};

export default Home;
