import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import ContactForm from '../components/ContactForm';
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./ContactPage.css";

export default function ContactPage() {
  useEffect(() => {
    document.title = "Contact Us | AXIZ Production";
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <div className="contact-page">
          <div className="contact-art" style={{ backgroundImage: 'url("/images/Retro Orange Telephone Receiver.webp")' }}>
            <h1 aria-label="Let's build your next moment">
              <svg aria-hidden="true" viewBox="0 0 700 390" fill="white" fontFamily="Arial, sans-serif" fontSize="75" letterSpacing="-4">
                <text x="0" y="60" textLength="245" lengthAdjust="spacingAndGlyphs">LET'S</text>
                <text x="0" y="131" textLength="540" lengthAdjust="spacingAndGlyphs">BUILD YOUR</text>
                <g fill="#f05a26" stroke="#f05a26" strokeWidth="4" fontWeight="900" fontSize="120">
                  <text x="0" y="251" textLength="435" lengthAdjust="spacingAndGlyphs">NEXT</text>
                  <text x="0" y="373" textLength="684" lengthAdjust="spacingAndGlyphs">MOMENT</text>
                </g>
              </svg>
            </h1>
            <address>
              <a href="mailto:info@axizpro.com"><Mail aria-hidden="true" />info@axizpro.com</a>
              <a href="tel:+97471867073"><Phone aria-hidden="true" />+974 7186 7073</a>
              <span><MapPin aria-hidden="true" />Qatar-Riyad-Europe</span>
            </address>
          </div>
          <Link to="/" aria-label="AXIZ home" className="absolute bottom-6 right-6 w-14 hover:opacity-80">
            <svg viewBox="0 0 56 50" aria-hidden="true">
              <path fill="white" d="M0 49 28 1 56 49H45L28 20 11 49Z"/>
              <path fill="#f58224" d="M0 49Q21 22 55 31Q28 30 11 49Z"/>
            </svg>
          </Link>
        </div>
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
