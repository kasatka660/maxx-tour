"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import "./Header.css";
import logoUrl from "../../assets/logo/logo.svg";
import DesktopNav from "./desktop-nav/DesktopNav";
import MobileNav from "./mobile-nav/MobileNav";
import SocialLinks from "../social-icons/SocialIcons";
import { YANDEX_MAPS_URL } from "../map/office-location";
import {
  PhoneIcon,
  LocationIcon,
  ClockIcon,
} from "../contact-icons/ContactIcons";

// Fixed two-tier header: a light contact strip on top (desktop only, hidden
// once the page scrolls), then the nav row on a translucent white fade that
// melts into the hero. Both rows share the content column (75rem + gutters),
// so the logo lines up with the hero text and the tour-search card.
const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 top-0 z-1000 w-full ${isScrolled ? "is-scrolled" : ""} ${isMenuOpen ? "is-menu-open" : ""}`}
      id="header"
    >
      <div className="header-strip hidden md:grid">
        <div className="header-strip__clip">
          <div className="header-inner header-strip__row">
            <div className="header-strip__contacts">
              <a
                href="tel:+375447362807"
                className="header-strip__item header-strip__phone"
              >
                <PhoneIcon size={14} />
                <span>+375 (44) 736-28-07</span>
              </a>
              <a
                href={YANDEX_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="header-strip__item"
                aria-label="проспект газеты Правды, 1 — открыть на Яндекс Картах"
              >
                <LocationIcon size={14} />
                <span>проспект газеты Правды, 1</span>
              </a>
              <span className="header-strip__item">
                <ClockIcon size={14} />
                <span>Пн–Пт 11:00–20:00</span>
              </span>
            </div>
            <div className="header-strip__socials">
              <SocialLinks size={16} linkClassName="header-strip__social" />
            </div>
          </div>
        </div>
      </div>

      <div className="header-main">
        <div className="header-inner header-main__row">
          <Link href="/" className="header-logo" aria-label="MaxxTour.by">
            {/* eslint-disable-next-line @next/next/no-img-element -- inlined
                SVG logo; next/image adds nothing here. */}
            <img src={logoUrl.src} alt="MaxxTour Logo" />
          </Link>

          <DesktopNav />

          <button
            className={`hamburger flex md:hidden ${isMenuOpen ? "open" : ""}`}
            aria-label="Меню"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      <MobileNav isOpen={isMenuOpen} onNavigate={() => setIsMenuOpen(false)} />
    </header>
  );
};

export default Header;
