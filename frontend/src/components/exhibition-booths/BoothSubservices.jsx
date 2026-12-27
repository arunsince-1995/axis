import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import "./BoothSubservices.css";

const boothServices = [
  {
    title: "Custom Booth Construction",
    tone: "dark",
    images: ["Fortinet Booth in Golden Exhibition Light", "exhibition stand 2", "display stands for your exhibition"],
  },
  {
    title: "Exhibition Build-Up",
    tone: "light",
    images: ["Modern Orange-Lit Expo Pavilion at Dusk", "Conference Hall", "AV & Technical Production"],
  },
  {
    title: "Promotional Counters",
    tone: "orange",
    images: ["Mall Kiosks & Retail Displays", "display stands for Seashoreexhibition", "Event Branding & Signage"],
  },
];

export default function BoothSubservices({ services = boothServices, heading = "Booth services" }) {
  const [active, setActive] = useState(0);

  return (
    <section className="container-axiz py-16 md:py-24" aria-labelledby="booth-services">
      <h2 id="booth-services" className="overline mb-8 flex items-center gap-3">
        <span className="h-px w-10 bg-current" /> {heading}
      </h2>
      <div className="booth-cards">
        {services.map(({ title, tone, images }, index) => (
          <article
            key={title}
            className={`booth-card booth-card--${tone}`}
            data-active={active === index}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setActive(index);
            }}
          >
            <h3>
              <button
                type="button"
                className="block w-full text-left"
                aria-expanded={active === index}
                aria-controls={`booth-details-${index}`}
                onClick={() => setActive(index)}
                onFocus={() => setActive(index)}
              >
                <span className="flex justify-between text-xs uppercase tracking-widest font-semibold">
                  Service <span>0{index + 1}</span>
                </span>
                <span className="booth-title font-display uppercase font-black">{title}</span>
              </button>
            </h3>
            <div id={`booth-details-${index}`} aria-hidden={active !== index}>
              <Link
                href="/contact"
                tabIndex={active === index ? 0 : -1}
                className="booth-enquiry"
                aria-label={`Enquire about ${title}`}
              >
                Enquire now <ArrowUpRight size={16} />
              </Link>
              <div className="booth-photos" aria-hidden="true">
                {images.map((image) => (
                  <img key={image} src={`/images/${image}.webp`} alt="" loading="lazy" />
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
