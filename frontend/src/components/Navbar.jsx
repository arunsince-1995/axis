import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  // Anchor href helper — if not on home, prepend "/" so it works as full path
  const a = (id) => (isHome ? `#${id}` : `/#${id}`);

  const links = [
    { label: "Services", href: "/services", isRoute: true },
    { label: "About", href: a("about"), isRoute: false },
    { label: "Clients", href: a("clients"), isRoute: false },
    { label: "Contact", href: "/contact", isRoute: true },
    { label: "Work", href: "/work", isRoute: true },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const LinkEl = ({ link, mobile = false, onClick }) => {
    const cls = mobile
      ? "text-white uppercase tracking-[0.25em] text-base font-semibold"
      : "link-axiz text-sm uppercase tracking-[0.25em] font-semibold text-white/80 hover:text-white";
    const testId = mobile
      ? `nav-link-mobile-${link.label.toLowerCase()}`
      : `nav-link-${link.label.toLowerCase()}`;
    if (link.isRoute) {
      return (
        <Link
          href={link.href}
          onClick={(e) => {
            if (onClick) onClick(e);
            window.scrollTo(0, 0);
            document.documentElement.scrollTop = 0;
            document.body.scrollTop = 0;
            if (window.__lenis) {
              window.__lenis.scrollTo(0, { immediate: true });
            }
          }}
          className={cls}
          data-testid={testId}
        >
          {link.label}
        </Link>
      );
    }
    return (
      <a href={link.href} onClick={onClick} className={cls} data-testid={testId}>
        {link.label}
      </a>
    );
  };

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.83, 0, 0.17, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/80 backdrop-blur-md border-b border-[#1a1a1a]"
          : "bg-transparent"
      }`}
      data-testid="navbar"
    >
      <div className="container-axiz flex items-center justify-between h-20">
        <Link href="/" className="flex h-6 md:h-8 aspect-[3509/934] items-center overflow-hidden" data-testid="navbar-logo">
          <img src="/white logo.png" alt="Axiz Logo" className="w-full h-auto" />
        </Link>

        {/* Desktop links */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-10">
          {links.map((l) => (
            <LinkEl key={l.label} link={l} />
          ))}
        </nav>

        <a
          href={a("contact")}
          className="hidden lg:inline-flex btn-primary-axiz"
          data-testid="navbar-cta"
        >
          Start a Project
        </a>

        <button
          aria-label="Toggle menu"
          className="lg:hidden text-white p-2"
          onClick={() => setOpen((v) => !v)}
          data-testid="navbar-mobile-toggle"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="lg:hidden overflow-hidden bg-black border-t border-[#1a1a1a]"
            data-testid="navbar-mobile-menu"
          >
            <div className="container-axiz py-6 flex flex-col gap-5">
              {links.map((l) => (
                <LinkEl key={l.label} link={l} mobile onClick={() => setOpen(false)} />
              ))}
              <a
                href={a("contact")}
                onClick={() => setOpen(false)}
                className="btn-primary-axiz self-start mt-2"
              >
                Start a Project
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
