"use client";

import React from "react";
import Link from "next/link";
import "./CookieBanner.css";
import { acceptConsent, declineConsent } from "./consent-store";
import { useConsent } from "./use-consent";

// Cookie notice with a real choice. Accepting lets optional third-party
// embeds (Yandex Maps) load; declining keeps them off. The choice can be
// changed from /cookie-policy, which brings the notice back.
const CookieBanner: React.FC = () => {
  const consent = useConsent();

  // Shown only once the browser knows there is no choice yet — never in the
  // prerendered HTML, so returning visitors see no flash.
  if (consent !== "unset") return null;

  return (
    <div
      className="cookie-banner"
      role="region"
      aria-label="Уведомление об использовании файлов cookie"
    >
      <p className="cookie-banner__text">
        Мы используем файлы cookie, чтобы сайт работал корректно. Сторонние
        сервисы, например Яндекс Карты, устанавливают свои cookie — вы можете
        разрешить или отклонить их. Подробнее — в{" "}
        <Link href="/cookie-policy" className="cookie-banner__link">
          политике обработки файлов cookie
        </Link>
        .
      </p>
      <div className="cookie-banner__actions">
        <button
          type="button"
          className="cookie-banner__decline"
          onClick={declineConsent}
        >
          Отклонить
        </button>
        <button
          type="button"
          className="cookie-banner__accept"
          onClick={acceptConsent}
        >
          Принять
        </button>
      </div>
    </div>
  );
};

export default CookieBanner;
