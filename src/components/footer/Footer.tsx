"use client";

import React from "react";
import Link from "next/link";
import "./Footer.css";
import SocialLinks from "../social-icons/SocialIcons";

const Footer: React.FC = () => {
  return (
    <footer>
      <div className="container flex flex-col md:flex-row justify-between">
        <div>
          <div className="flex flex-col mb-6">
            <span>ИП Сикорская Наталья Александровна, УНП 193880975</span>
            <span>
              Р/с: BY81 UNBS 3013 0291 2000 0001 3933 в ЗАО «БСБ Банк», БИК:
              UNBSBY2X
            </span>
            <span>Адрес: 220116, г. Минск, пр. газеты Правды, 1</span>
          </div>
          <div className="md:block hidden">
            <span className="text-sm" suppressHydrationWarning>
              &copy; {new Date().getFullYear()} MaxxTour.by - Семейное
              турагентство в Минске
            </span>
          </div>
        </div>

        <div className="flex flex-col text-sm gap-4">
          <div className="flex flex-col gap-2">
            <a
              href="/docs/dogovor-oferty.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              Договор оферты
            </a>
            <a
              href="/docs/politika-konfidencialnosti.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              Политика конфиденциальности
            </a>
            <Link href="/cookie-policy">
              Политика обработки файлов cookie
            </Link>
          </div>

          <div className="footer-socials flex gap-4 items-center">
            <SocialLinks />

            <button
              className="footer-top ml-auto"
              id="backToTop"
              aria-label="Наверх"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <polyline points="18 15 12 9 6 15"></polyline>
              </svg>
            </button>
          </div>

          <div className="md:hidden">
            <span className="text-sm" suppressHydrationWarning>
              &copy; {new Date().getFullYear()} MaxxTour.by - Семейное
              турагентство в Минске
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
