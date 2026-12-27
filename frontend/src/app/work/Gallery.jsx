"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import { clients } from "./clients";
import "./gallery.css";

const count = clients.length;
const num = n => String(n).padStart(2, "0");
const photo = client => "/images/" + client.image + ".webp";
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Gallery() {
  const track = useRef(null);
  const wall = useRef(null);
  const modal = useRef(null);
  const source = useRef(null);
  const [current, setCurrent] = useState(0);
  const [selected, select] = useState(null);
  const client = clients[selected];

  function visit(index) {
    const el = track.current;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const target = top + (el.offsetHeight - el.firstElementChild.offsetHeight) * index / count;
    if (window.__lenis) window.__lenis.scrollTo(target, { immediate: reduced() });
    else window.scrollTo({ top: target, behavior: reduced() ? "instant" : "smooth" });
  }

  useLayoutEffect(() => {
    const el = track.current;
    const room = el.firstElementChild;
    const panels = Array.from(wall.current.children);
    function draw() {
      const travel = el.offsetHeight - room.offsetHeight;
      const progress = Math.max(0, Math.min(1, -el.getBoundingClientRect().top / travel));
      const step = reduced() ? Math.round(progress * count) : progress * count;
      const narrow = room.clientWidth < 760;
      setCurrent(Math.round(step));
      room.style.setProperty("--progress", progress);
      // Project equally spaced exhibits onto a wall that recedes to the right.
      panels.forEach((panel, i) => {
        const d = i - step;
        const depth = 1 + Math.max(-0.6, d) * (narrow ? 0.09 : 0.25);
        const x = narrow ? 50 + 84 * d / depth : 27 + 44 * d / depth;
        const hidden = x < -23 || x > (narrow ? 150 : 112);
        panel.inert = hidden;
        panel.style.visibility = hidden ? "hidden" : "visible";
        if (hidden) return;
        const scale = narrow ? 1 / depth : depth ** -1.56;
        panel.style.left = x + "%";
        panel.style.transform = "translate(-50%,-50%) scale(" + scale + ") perspective(90vw) rotateY(" +
          (narrow ? 0 : Math.min(36, Math.max(0, 27 - 6 * d))) + "deg)";
        panel.style.setProperty("--mirror", (narrow ? 66 : 2 * (48 - 0.51 * x + 0.0025 * x * x) / scale) + "svh");
      });
    }
    draw();
    window.addEventListener("scroll", draw, { passive: true });
    window.addEventListener("resize", draw);
    return () => {
      window.removeEventListener("scroll", draw);
      window.removeEventListener("resize", draw);
    };
  }, []);

  useEffect(() => {
    if (selected === null) return;
    const dialog = modal.current;
    const lenis = window.__lenis;
    lenis?.stop();
    dialog.showModal();
    return () => {
      dialog.close();
      lenis?.start();
    };
  }, [selected !== null]);

  useEffect(() => {
    if (selected === null || reduced()) return;
    const img = modal.current.querySelector("img");
    const a = source.current;
    const b = img.getBoundingClientRect();
    img.animate([
      { transform: a ? "translate(" + (a.left-b.left) + "px," + (a.top-b.top) + "px) scale(" +
          a.width/b.width + "," + a.height/b.height + ")" : "translateX(5%)", opacity: a ? 1 : 0 },
      { transform: "none", opacity: 1 }
    ], { duration: a ? 850 : 400, easing: "cubic-bezier(.2,.75,.2,1)" });
  }, [selected]);

  function change(delta) {
    if (selected !== null) {
      source.current = null;
      select((selected + delta + count) % count);
    } else visit(Math.max(0, Math.min(count, current + delta)));
  }

  function arrows(event) {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      change(event.key === "ArrowRight" ? 1 : -1);
    }
  }

  return (
    <>
      <Navbar />
      <main ref={track} className="work-tour" style={{ "--stops": count }} onKeyDown={arrows}>
        <section className="work-room" aria-label="Client gallery">
          <div className="work-floor" />
          <div ref={wall} className="work-wall">
            <div className="work-intro">
              <p className="overline">Client gallery / 2024 - 2026</p>
              <h1 className="font-display">Our Work</h1>
              <button onClick={() => visit(1)}>Explore the gallery <ArrowRight /></button>
            </div>
            {clients.map((item, i) => (
              <button key={item.name} className="exhibit" aria-haspopup="dialog"
                onClick={e => {
                  source.current = e.currentTarget.querySelector("img").getBoundingClientRect();
                  select(i);
                }}>
                <img src={photo(item)} alt="" draggable="false" />
                <span><b>{num(i+1)}</b>{item.name}<ArrowUpRight size={17} /></span>
                <img className="reflection" src={photo(item)} alt="" draggable="false" />
              </button>
            ))}
          </div>
          <div className="tour-bar">
            <span aria-live="polite">{num(current)} / {num(count)}</span>
            <div className="tour-line" />
            <span>{current ? "Open a project" : "Scroll to explore"}</span>
            <button disabled={!current} aria-label="Previous exhibit" onClick={() => change(-1)}><ArrowLeft /></button>
            <button disabled={current === count} aria-label="Next exhibit" onClick={() => change(1)}><ArrowRight /></button>
          </div>
        </section>
        <dialog ref={modal} className="work-dialog" aria-labelledby="client-name" data-lenis-prevent=""
          onCancel={e => { e.preventDefault(); select(null); }}
          onClick={e => { if (e.target === modal.current) select(null); }}>
          {client && <>
            <img key={client.name} src={photo(client)} alt={client.project} />
            <article>
              <div className="flex items-center justify-between">
                <span className="overline">Client {num(selected+1)} / {num(count)}</span>
                <button aria-label="Close project" onClick={() => select(null)}><X /></button>
              </div>
              <div aria-live="polite">
                <h2 className="font-display" id="client-name">{client.name}</h2>
                <p>{client.brief}</p>
                <dl>{[["Project", client.project], ["Service", client.service], ["Year", client.year]].map(([label,value]) =>
                  <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
              </div>
              <div className="flex justify-between">
                <button onClick={() => change(-1)}><ArrowLeft size={18} /> Previous</button>
                <button onClick={() => change(1)}>Next <ArrowRight size={18} /></button>
              </div>
            </article>
          </>}
        </dialog>
      </main>
    </>
  );
}
