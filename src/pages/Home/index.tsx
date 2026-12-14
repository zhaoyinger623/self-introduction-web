import React from "react";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import About from "./components/About";
import AIThinking from "./components/AIThinking";
import Skills from "./components/Skills";
import RoleBoundaries from "./components/RoleBoundaries";
import Portfolio from "./components/Portfolio";
import TeamLeadership from "./components/TeamLeadership";
import Experience from "./components/Experience";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import landingStyles from "./index.module.less";

const Home: React.FC = () => {
  return (
    <>
      <Navbar />
      <div className={`home-landing-inner ${landingStyles.landingStack}`}>
        <Hero />
        <Stats />
      </div>
      <About />
      <AIThinking />
      <Skills />
      <RoleBoundaries />
      <Portfolio />
      <TeamLeadership />
      <Experience />
      <CTA />
      <Footer />
    </>
  );
};

export default Home;
