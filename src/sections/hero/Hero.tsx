"use client";

import React, { useContext } from "react";
import Image from "next/image";
import "./Hero.css";
import { ConsultationModalContext } from "../../utils/context/consultation-modal";
// The lossless master: next/image derives every size and format from it at
// request time, so there are no hand-encoded variants to keep in sync.
import heroImage from "../../assets/images/home-bg-santorini.png";

const Hero: React.FC = () => {
  const modalContext = useContext(ConsultationModalContext);

  return (
    <section className="hero" id="home">
      <Image
        className="hero-bg"
        src={heroImage}
        alt=""
        fill
        /* Under-declares the width on purpose — the hero is full-bleed at
           every size. 70vw puts a DPR-3 phone on the 1080w candidate instead
           of 1920w; 50vw puts a DPR-2 tablet on 828w, roughly half the pixels
           it could use. The overlay hides the softness. */
        sizes="(max-width: 767px) 70vw, 100vw"
        loading="eager"
        fetchPriority="high"
      />
      <div className="hero-overlay"></div>
      <div className="hero-content z-1 text-left max-w-2xl mr-auto px-4">
        <h1 className="hero-title">
          <span className="hero-title__rest">Откройте мир вместе с </span>
          <span className="hero-title__brand">Maxx Tour</span>
        </h1>
        <p className="hero-subtitle">
          Семейное турагентство в Минске. Подберём идеальный тур для вас и вашей
          семьи — с заботой и вниманием к каждой детали.
        </p>
        <button className="hero-cta" onClick={modalContext.open}>
          Получить консультацию
        </button>
      </div>
    </section>
  );
};

export default Hero;
