import Link from "next/link";
import React from "react";
import { motion } from "framer-motion";
import {
  Layers,
  Sparkles,
  Speaker,
  Monitor,
  Megaphone,
  Store,
  Box,
  Palette,
} from "lucide-react";

const services = [
  {
    icon: Layers,
    hoverImage: "/images/Fortinet Booth in Golden Exhibition Light.webp",
    title: "Exhibition Booths",
    href: "/services/exhibition-booths",
    desc: "Custom Booth Construction · Booth Design · Exhibition Build-Up",
    span: "md:col-span-2",
  },
  {
    icon: Sparkles,
    hoverImage: "/images/Event Production.webp",
    title: "Event Production",
    href: "/services/event-production",
    desc: "Product Launches · Conferences · Award Nights",
    span: "md:col-span-1",
  },
  {
    icon: Speaker,
    hoverImage: "/images/AV & Technical Production.webp",
    title: "AV & Technical Production",
    href: "/services/av-technical-production",
    desc: "Professional Audio · Lighting · Sound Systems · Technical Support",
    span: "md:col-span-1",
  },
  {
    icon: Monitor,
    hoverImage: "/images/AxizPro Waves on a Grand Stage.webp",
    title: "LED & Digital Displays",
    href: "/services/led-digital-displays",
    desc: "LED Screen Rental · Digital Displays · Video Walls",
    span: "md:col-span-2",
  },
  {
    icon: Megaphone,
    hoverImage: "/images/Modern Orange-Lit Expo Pavilion at Dusk.webp",
    title: "Brand Activations & Roadshows",
    href: "/services/brand-activations-roadshows",
    desc: "Brand Experiences · Promotional Activations · Roadshows",
    span: "md:col-span-2",
  },
  {
    icon: Store,
    hoverImage: "/images/Mall Kiosks & Retail Displays.webp",
    title: "Mall Kiosks & Retail Displays",
    href: "/services/mall-kiosks-retail-displays",
    desc: "Custom Kiosks · Promotional Counters · Retail Installations",
    span: "md:col-span-1",
  },
  {
    icon: Box,
    hoverImage: "/images/3D Projection Mapping.webp",
    title: "3D Projection Mapping",
    href: "/services/3d-projection-mapping",
    desc: "Architectural Mapping · Immersive Visuals · Projection Experiences",
    span: "md:col-span-1",
  },
  {
    icon: Palette,
    hoverImage: "/images/Event Branding & Signage.webp",
    title: "Event Branding & Signage",
    desc: "Event Graphics · Backdrops · Signage · Branding Production",
    span: "md:col-span-2",
  },
];

const Services = () => {
  return (
    <section
      id="services"
      className="relative bg-[#0A0A0A] py-24 md:py-32 border-t border-[#1a1a1a] overflow-hidden"
      data-testid="services-section"
    >
      <div className="container-axiz">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-10 bg-[#F05A26]" />
              <span className="overline">Capabilities · 01—08</span>
            </div>
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-display uppercase font-black text-white text-5xl md:text-6xl lg:text-7xl leading-[0.9] tracking-tight"
            >
              Built for <span className="text-gradient-brand">brands</span> <br />
              That never settle for the ordinary.
            </motion.h2>
          </div>
          <p className="text-white/60 max-w-sm text-base">
            Eight core disciplines, one production team. Engage one or all — we'll architect the rest.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {services.map((s, idx) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: (idx % 3) * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
                className={`group relative isolate bg-black border border-[#1f1f1f] hover:border-[#F05A26] p-8 md:p-10 transition-all duration-500 overflow-hidden ${s.span}`}
                data-testid={`service-card-${idx}`}
              >
                {s.hoverImage && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{
                      backgroundImage: `linear-gradient(rgb(0 0 0 / 60%), rgb(0 0 0 / 90%)), url("${s.hoverImage}")`,
                    }}
                  />
                )}
                {/* Accent corner with Icon */}
                <div className="absolute top-0 right-0 w-12 h-12 md:w-16 md:h-16 border-l border-b border-[#1f1f1f] group-hover:border-[#F05A26] transition-colors flex items-center justify-center">
                  <Icon
                    size={24}
                    className="text-white/40 group-hover:text-[#FFCB05] transition-colors duration-500"
                    strokeWidth={1.5}
                  />
                </div>

                <div className="mb-12">
                  <span className="font-display text-[#373D42] group-hover:text-[#F05A26] transition-colors text-3xl font-black">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="font-display uppercase text-2xl md:text-3xl font-black text-white mb-4 leading-tight">
                  {s.href ? (
                    <Link href={s.href} className="after:absolute after:inset-0">
                      {s.title}
                    </Link>
                  ) : s.title}
                </h3>
                <p className="text-white/60 text-sm md:text-base leading-relaxed">
                  {s.desc}
                </p>

                {/* Hover line */}
                <div className="mt-8 h-px w-0 group-hover:w-full bg-gradient-to-r from-[#F05A26] to-[#FFCB05] transition-all duration-700" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
