import React from "react";
import Header from "@/components/site/Header";
import Hero from "@/components/site/Hero";
import Pillars from "@/components/site/Pillars";
import Products from "@/components/site/Products";
import About from "@/components/site/About";
import Heritage from "@/components/site/Heritage";
import Coverage from "@/components/site/Coverage";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";

const Home = () => {
  return (
    <div data-testid="home-page" className="min-h-screen bg-[#F7F5F0]">
      <Header />
      <main>
        <Hero />
        <Pillars />
        <Products />
        <About />
        <Heritage />
        <Coverage />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
