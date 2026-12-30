"use client";

import React from "react";
import "./MobileNav.css";
import NavLinks from "../nav/NavLinks";
import { YANDEX_MAPS_URL } from "../../map/office-location";
import HeaderCta from "../cta/HeaderCta";
import SocialLinks from "../../social-icons/SocialIcons";
import {
  PhoneIcon,
  LocationIcon,
  ClockIcon,
} from "../../contact-icons/ContactIcons";

interface MobileNavProps {
  isOpen: boolean;
  // Called when a nav link is tapped, so the header can close the menu.
  onNavigate: () => void;
}

// Full-height mobile menu: section links plus contact info and socials.
const MobileNav: React.FC<MobileNavProps> = ({ isOpen, onNavigate }) => (
  <nav
    className={`mobile-nav items-center flex md:hidden -mx-4 ${isOpen ? "open" : ""}`}
    id="mobile-nav"
  >
    <NavLinks onNavigate={onNavigate} />
    <HeaderCta onClick={onNavigate} />

    <div className="mobile-nav-contacts flex flex-col gap-4">
      <a href="tel:+375447362807" className="mobile-contact-item">
        <PhoneIcon />
        <span>+375 (44) 736-28-07</span>
      </a>
      <a
        href={YANDEX_MAPS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mobile-contact-item"
        aria-label="проспект газеты Правды, 1 — открыть на Яндекс Картах"
      >
        <LocationIcon />
        <span>проспект газеты Правды, 1</span>
      </a>
      <span className="mobile-contact-item">
        <ClockIcon />
        <span>Пн–Пт 11:00–20:00</span>
      </span>

      <div className="mobile-nav-socials flex gap-5">
        <SocialLinks linkClassName="mobile-nav-social" />
      </div>
    </div>
  </nav>
);

export default MobileNav;
