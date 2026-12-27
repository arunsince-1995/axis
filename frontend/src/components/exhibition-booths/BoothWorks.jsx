import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import "./BoothWorks.css";

// Placeholder clients until the project credits are confirmed.
const boothProjects = [
  ["Nova Systems", "Custom booth construction", "exhibition stand 2"],
  ["Orbis Group", "Exhibition build-up", "Modern Orange-Lit Expo Pavilion at Dusk"],
  ["Forma Retail", "Promotional counters", "Mall Kiosks & Retail Displays"],
  ["Arcwell", "Custom booth construction", "display stands for your exhibition"],
  ["Vela Industries", "Exhibition build-up", "display stands for Seashoreexhibition"],
  ["Vertex Labs", "Custom booth construction", "Fortinet Booth in Golden Exhibition Light"],
];

const number = (value) => String(value).padStart(2, "0");

function WorkCard({ project, index, position }) {
  const [client, service, image] = project;
  const range = [index - 1, index, index + 1];
  const rotateY = useTransform(position, range, [18, 0, -18]);
  const opacity = useTransform(position, range, [0.48, 1, 0.48]);
  const color = useTransform(position, range, ["#454545", "#f05a26", "#454545"]);

  return (
    <article className="booth-work">
      <motion.span aria-hidden="true" className="booth-work-index font-display" style={{ color }}>
        {number(index + 1)}
      </motion.span>
      <motion.img
        className="aspect-square w-full rounded-2xl object-cover shadow-2xl"
        style={{ rotateY, transformPerspective: 950 }}
        src={`/images/${image}.webp`}
        alt=""
      />
      <motion.div className="mt-4" style={{ opacity }}>
        <h3 className="font-display uppercase font-black text-2xl md:text-3xl leading-tight">{client}</h3>
        <p className="mt-1 text-sm text-white/75">{service}</p>
      </motion.div>
    </article>
  );
}

export default function BoothWorks({ projects = boothProjects }) {
  const section = useRef(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const position = useTransform(scrollYProgress, [0, 1], [0, projects.length - 1]);
  // The track is one card plus its gap wide, so each 100% step centers the next card.
  const x = useTransform(position, (value) => `${-100 * value}%`);
  const current = useTransform(position, (value) => number(Math.round(value) + 1));
  const glow = useTransform(scrollYProgress, [0, 0.5, 1], ["#1f282e", "#401d10", "#201e1a"]);

  return (
    <section
      ref={section}
      aria-labelledby="works-title"
      className="booth-works"
      style={{ "--travel": `${(projects.length - 1) * 55}svh` }}
    >
      <motion.div className="works-stage" style={{ "--glow": glow }}>
        <div className="container-axiz w-full">
          <h2 id="works-title" className="font-display uppercase font-black text-4xl md:text-5xl lg:text-6xl tracking-tight leading-none">
            Our <span className="text-gradient-brand">Works</span>
          </h2>
        </div>
        <motion.div className="works-track" style={{ x }}>
          {projects.map((project, index) => (
            <WorkCard key={project[0]} project={project} index={index} position={position} />
          ))}
        </motion.div>
        <div aria-hidden="true" className="works-progress container-axiz w-full flex items-center gap-5 text-xs font-bold tabular-nums">
          <motion.span>{current}</motion.span>
          <div className="h-px flex-1 bg-white/20">
            <motion.div className="h-0.5 origin-left bg-[#F05A26]" style={{ scaleX: scrollYProgress }} />
          </div>
          {number(projects.length)}
        </div>
      </motion.div>
    </section>
  );
}
