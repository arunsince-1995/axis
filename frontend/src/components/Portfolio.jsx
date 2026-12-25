import React from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const events = [
  {
    title: "Vertex Global Summit",
    client: "Vertex Capital",
    tags: ["Conference", "Hybrid"],
    img: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1400&q=80",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    title: "Aurora Awards Night",
    client: "Aurora Group",
    tags: ["Gala", "Stage"],
    img: "https://images.unsplash.com/photo-1607872863060-fb85bd7229c4?auto=format&fit=crop&w=1000&q=80",
    span: "md:col-span-1",
  },
  {
    title: "Helios Product Launch",
    client: "Helios Tech",
    tags: ["Activation"],
    img: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1000&q=80",
    span: "md:col-span-1",
  },
  {
    title: "Nexus Investor Day",
    client: "Nexus Holdings",
    tags: ["Keynote"],
    img: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1000&q=80",
    span: "md:col-span-1",
  },
  {
    title: "Orbit Hybrid Conference",
    client: "Orbit Industries",
    tags: ["Hybrid", "Broadcast"],
    img: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1400&q=80",
    span: "md:col-span-2",
  },
];

const RevealLine = ({ progress, index, y, width, children }) => {
  const start = index * 0.2;
  const range = [start, start + 0.4];
  const opacity = useTransform(progress, range, [0, 1]);
  const lift = useTransform(progress, range, [36, 0]);
  const reduceMotion = useReducedMotion();

  return (
    <motion.g style={reduceMotion ? {} : { opacity, y: lift }}>
      <text x="744" y={y} textLength={width} lengthAdjust="spacingAndGlyphs">
        {children}
      </text>
    </motion.g>
  );
};

const Portfolio = () => {
  const headingRef = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: headingRef,
    offset: ["center 110%", "center 52%"],
  });

  return (
    <section
      id="portfolio"
      className="relative bg-black pb-24 md:pb-32 border-t border-[#1a1a1a]"
      data-testid="portfolio-section"
    >
      <h2 ref={headingRef} className="relative">
        <span className="sr-only">What we build speaks louder than what we say</span>
        <img
          src="/images/Reaching Hands Over a Glowing Horizon.webp"
          alt=""
          width="1488"
          height="1057"
          loading="lazy"
          className="block w-full h-auto"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 1488 1057"
          className="absolute inset-0 w-full h-full font-display font-black"
        >
          <defs>
            {/* Match the orange disc in the original image coordinates. */}
            <radialGradient id="portfolio-lettering" gradientUnits="userSpaceOnUse" cx="732" cy="534" r="247">
              <stop offset="100%" stopColor="white" stopOpacity="0" />
              <stop offset="100%" stopColor="white" />
            </radialGradient>
          </defs>
          <g
            textAnchor="middle"
            fontSize="102"
            fill="url(#portfolio-lettering)"
            stroke="white"
            strokeWidth="1.6"
            strokeLinejoin="round"
          >
            <RevealLine progress={scrollYProgress} index={0} y={402} width={1040}>WHAT WE BUILD</RevealLine>
            <RevealLine progress={scrollYProgress} index={1} y={510} width={1120}>SPEAKS LOUDER</RevealLine>
            <RevealLine progress={scrollYProgress} index={2} y={618} width={374}>THAN</RevealLine>
            <RevealLine progress={scrollYProgress} index={3} y={726} width={914}>WHAT WE SAY</RevealLine>
          </g>
        </svg>
      </h2>

      <div className="container-axiz pt-12">
        <div className="flex flex-wrap items-center justify-between gap-6 mb-10">
          <span className="overline">Recent Work · Selected</span>
          <a href="#contact" className="btn-ghost-axiz">
            Request Full Deck
            <ArrowUpRight size={14} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 auto-rows-[320px]">
          {events.map((e, i) => (
            <motion.a
              key={e.title}
              href="#contact"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className={`relative group overflow-hidden border border-[#1a1a1a] ${e.span}`}
              data-testid={`portfolio-item-${i}`}
            >
              <img
                src={e.img}
                alt={e.title}
                className="absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-out grayscale group-hover:grayscale-0 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

              {/* Tags */}
              <div className="absolute top-5 left-5 flex flex-wrap gap-2">
                {e.tags.map((t) => (
                  <span
                    key={t}
                    className="text-[10px] uppercase tracking-[0.25em] font-bold text-white bg-black/60 border border-white/20 px-2.5 py-1"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Hover icon */}
              <div className="absolute top-5 right-5 w-10 h-10 flex items-center justify-center bg-[#F05A26] translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <ArrowUpRight size={18} className="text-white" />
              </div>

              {/* Title */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="text-[10px] tracking-[0.3em] uppercase font-bold text-[#FFCB05] mb-2">
                  {e.client}
                </div>
                <div className="font-display uppercase font-black text-white text-xl md:text-2xl leading-tight">
                  {e.title}
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
