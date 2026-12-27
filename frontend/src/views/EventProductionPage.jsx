"use client";

import React from "react";
import Navbar from "../components/Navbar";
import ExhibitionBoothsHero from "../components/exhibition-booths/ExhibitionBoothsHero";
import BoothSubservices from "../components/exhibition-booths/BoothSubservices";
import BoothWorks from "../components/exhibition-booths/BoothWorks";
import Footer from "../components/Footer";

const services = [
  {
    title: "Corporate and government events",
    tone: "dark",
    images: ["Conference Hall", "corporate events", "Moody Orange-Lit Networking Event"],
  },
  {
    title: "Innovative Event Design",
    tone: "light",
    images: ["AxizPro Waves on a Grand Stage", "AV & Technical Production", "Event Production"],
  },
  {
    title: "Product launches and brand activations",
    tone: "orange",
    images: ["Event Branding & Signage", "Event Production", "Mall Kiosks & Retail Displays"],
  },
];

// Sample projects and photos until the portfolio is ready.
const projects = [
  ["Annual Summit", "Corporate events", "corporate events"],
  ["Innovation Forum", "Government events", "Conference Hall"],
  ["Opening Night", "Stage design", "AxizPro Waves on a Grand Stage"],
  ["Product Reveal", "Product launches", "Event Production"],
  ["Brand Showcase", "Brand activations", "Event Branding & Signage"],
  ["Networking Gala", "Event design", "Moody Orange-Lit Networking Event"],
];

export default function EventProductionPage() {
  return (
    <div className="App bg-black text-white">
      <Navbar />
      <main className="production-services">
        <ExhibitionBoothsHero
          title="Event"
          accent="Production"
          image="Event Production"
          alt=""
          action="Plan your event"
        >
          From government summits to product launches, we design the stage,
          coordinate the crew and run the show.
        </ExhibitionBoothsHero>
        <BoothSubservices services={services} heading="Event production services" />
        <BoothWorks projects={projects} />
      </main>
      <Footer />
    </div>
  );
}
