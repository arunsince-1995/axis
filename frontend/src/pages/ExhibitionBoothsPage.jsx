import React, { useEffect } from "react";
import Navbar from "../components/Navbar";
import ExhibitionBoothsHero from "../components/exhibition-booths/ExhibitionBoothsHero";
import BoothSubservices from "../components/exhibition-booths/BoothSubservices";
import BoothWorks from "../components/exhibition-booths/BoothWorks";
import Footer from "../components/Footer";

export default function ExhibitionBoothsPage() {
  useEffect(() => {
    document.title = "Exhibition Booths | AXIZ Production";
  }, []);

  return (
    <div className="App bg-black text-white">
      <Navbar />
      <main>
        <ExhibitionBoothsHero />
        <BoothSubservices />
        <BoothWorks />
      </main>
      <Footer />
    </div>
  );
}
