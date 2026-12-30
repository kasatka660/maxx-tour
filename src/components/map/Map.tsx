"use client";

import React from "react";
import "./Map.css";
import MapIllustration from "./MapIllustration";
import { YANDEX_MAP_EMBED_SRC, YANDEX_MAPS_URL } from "./office-location";
import { acceptConsent } from "../cookie-banner/consent-store";
import { useConsent } from "../cookie-banner/use-consent";

// Embedded Yandex map pointing at the MaxxTour office. Yandex sets its own
// cookies, so the iframe only loads once the visitor has accepted cookies.
// Until then — and in the prerendered HTML — a same-size placeholder shows a
// sketch of the area (MapIllustration) and offers to allow the map or to open
// it on Yandex's site instead.
const Map: React.FC = () => {
  const consent = useConsent();

  return (
    <div className="w-full max-w-[640px]">
      {consent === "accepted" ? (
        <iframe
          title="MaxxTour на карте"
          src={YANDEX_MAP_EMBED_SRC}
          loading="lazy"
          className="map-frame"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      ) : (
        <div className="map-frame map-placeholder">
          <MapIllustration className="map-placeholder__art" />
          {/* "unknown" = prerender / first paint: show just the sketch, so
              accepted visitors don't see the consent prompt flash by. */}
          {consent !== "unknown" && (
            <div className="map-placeholder__panel">
              <p className="map-placeholder__text">
                Яндекс Карта загружается только с вашего согласия на
                использование файлов cookie.
              </p>
              <div className="map-placeholder__actions">
                <button
                  type="button"
                  className="map-placeholder__allow"
                  onClick={acceptConsent}
                >
                  Разрешить и показать карту
                </button>
                <a
                  href={YANDEX_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="map-placeholder__external"
                >
                  Открыть в Яндекс Картах
                </a>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Map;
