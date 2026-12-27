"use client";

import React from "react";
import Navbar from "../components/Navbar";
import ExhibitionBoothsHero from "../components/exhibition-booths/ExhibitionBoothsHero";
import BoothSubservices from "../components/exhibition-booths/BoothSubservices";
import BoothWorks from "../components/exhibition-booths/BoothWorks";
import Footer from "../components/Footer";

const services = [
  {
    title: "Creative Display",
    tone: "dark",
    images: ["3D Projection Mapping", "AxizPro Waves on a Grand Stage", "Reaching Hands Over a Glowing Horizon"],
  },
  {
    title: "Indoor Advertisement",
    tone: "light",
    images: ["Mall Kiosks & Retail Displays", "Event Branding & Signage", "display stands for your exhibition"],
  },
  {
    title: "Corporate",
    tone: "orange",
    images: ["Conference Hall", "corporate events", "AV & Technical Production"],
  },
];

// Placeholder projects and images.
const projects = [
  ["Panoramic Stage", "Curved LED backdrop", "AxizPro Waves on a Grand Stage"],
  ["Retail Showcase", "Indoor advertising screens", "Mall Kiosks & Retail Displays"],
  ["Company Summit", "Presentation video wall", "Conference Hall"],
  ["Digital Canvas", "Creative display installation", "3D Projection Mapping"],
  ["Brand Spotlight", "Digital signage", "Event Branding & Signage"],
  ["Leadership Forum", "Corporate stage screens", "corporate events"],
];

export default function LEDDisplaysPage() {
  return (
    <div className="App bg-black text-white">
      <Navbar />
      <main className="production-services">
        <ExhibitionBoothsHero
          title="LED & Digital"
          accent="Displays"
          image="AxizPro Waves on a Grand Stage"
          alt=""
          action="Plan your display"
        >
          We design and install LED walls, retail screens and corporate displays.
          We match screen size, brightness and resolution to your space and the
          distance your audience will view it from.
        </ExhibitionBoothsHero>
        <BoothSubservices services={services} heading="LED & digital display services" />
        <BoothWorks projects={projects} />
      </main>
      <Footer />
    </div>
  );
}
