"use client";

import React from "react";
import Navbar from "../components/Navbar";
import ExhibitionBoothsHero from "../components/exhibition-booths/ExhibitionBoothsHero";
import BoothSubservices from "../components/exhibition-booths/BoothSubservices";
import BoothWorks from "../components/exhibition-booths/BoothWorks";
import Footer from "../components/Footer";

export default function ServiceDetail({ title, accent, action, description, services, projects }) {
  return (
    <div className="App bg-black text-white">
      <Navbar />
      <main className="production-services">
        <ExhibitionBoothsHero
          title={title}
          accent={accent}
          image={projects[0][2]}
          alt=""
          action={action}
          compact
        >
          {description}
        </ExhibitionBoothsHero>
        <BoothSubservices services={services} heading="Our services" />
        <BoothWorks projects={projects} />
      </main>
      <Footer />
    </div>
  );
}
