"use client";

import React from "react";
import Navbar from "../components/Navbar";
import ExhibitionBoothsHero from "../components/exhibition-booths/ExhibitionBoothsHero";
import BoothSubservices from "../components/exhibition-booths/BoothSubservices";
import BoothWorks from "../components/exhibition-booths/BoothWorks";
import Footer from "../components/Footer";

const services = [
  {
    title: "AV & Technical Planning",
    tone: "dark",
    images: ["Conference Hall", "AV & Technical Production", "corporate events"],
  },
  {
    title: "Audio & Visual Equipment Coordination",
    tone: "light",
    images: ["AV & Technical Production", "Event Production", "AxizPro Waves on a Grand Stage"],
  },
  {
    title: "Stage & Event Production Support",
    tone: "orange",
    images: ["AxizPro Waves on a Grand Stage", "Moody Orange-Lit Networking Event", "Conference Hall"],
  },
];

// Placeholder projects and images.
const projects = [
  ["Keynote Stage", "Microphone and screen setup", "AV & Technical Production"],
  ["Conference Hall", "Sound coverage planning", "Conference Hall"],
  ["Opening Show", "Lighting and video cues", "AxizPro Waves on a Grand Stage"],
  ["Panel Discussion", "Live audio mixing", "corporate events"],
  ["Product Launch", "Stage and playback support", "Event Production"],
  ["Evening Reception", "Lighting design", "Moody Orange-Lit Networking Event"],
];

export default function AVProductionPage() {
  return (
    <div className="App bg-black text-white">
      <Navbar />
      <main className="production-services">
        <ExhibitionBoothsHero
          title="AV & Technical"
          accent="Production"
          image="AV & Technical Production"
          alt=""
          action="Plan your AV setup"
        >
          We plan sound, lighting and video for your venue, coordinate equipment
          and run stage cues from rehearsal through the final presentation.
        </ExhibitionBoothsHero>
        <BoothSubservices services={services} heading="AV & technical services" />
        <BoothWorks projects={projects} />
      </main>
      <Footer />
    </div>
  );
}
