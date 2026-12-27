import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function ExhibitionBoothsHero() {
  return (
    <section
      aria-labelledby="booths-heading"
      className="relative isolate flex min-h-[85svh] items-end overflow-hidden bg-black pt-36 pb-16 md:pb-24"
    >
      <img
        src="/images/Fortinet Booth in Golden Exhibition Light.webp"
        alt="Fortinet exhibition booth under warm lighting"
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/60 to-black/30 md:bg-gradient-to-r md:via-black/50 md:to-transparent" />
      <div className="container-axiz w-full">
        <Link
          to="/services"
          className="mb-8 inline-flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-white/80 transition-colors hover:text-[#F05A26]"
        >
          <ArrowLeft size={16} /> All services
        </Link>
        <h1
          id="booths-heading"
          className="font-display uppercase text-white leading-[0.88] text-[11vw] sm:text-[9vw] lg:text-[7vw] font-black tracking-tight"
        >
          Exhibition <br />
          <span className="text-gradient-brand">Booths</span>
        </h1>
        <p className="mt-6 max-w-md text-base leading-relaxed text-white/90 md:text-lg">
          We design, build and install custom exhibition booths around your products,
          your team and the way visitors move through your space.
        </p>
        <Link to="/contact" className="btn-primary-axiz mt-8">
          Plan your booth <ArrowUpRight size={16} />
        </Link>
      </div>
    </section>
  );
}
