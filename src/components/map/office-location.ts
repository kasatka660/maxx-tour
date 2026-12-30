// Single source for where the office is on the map. Used by the embedded
// Yandex map (Map.tsx) and by every address link on the site. To move the pin,
// change OFFICE_COORDS — Yandex wants longitude first.

// Office: проспект газеты Правды, 1, Minsk.
export const OFFICE_COORDS = "27.484807,53.871274";

// Yandex Maps widget centred on the office with a red pin (pm2rdm).
export const YANDEX_MAP_EMBED_SRC =
  "https://yandex.by/map-widget/v1/?" +
  new URLSearchParams({
    ll: OFFICE_COORDS,
    z: "17",
    pt: `${OFFICE_COORDS},pm2rdm`,
  });

// The office on yandex.by/maps, opened in a new tab. A plain link embeds
// nothing, so it needs no cookie consent.
export const YANDEX_MAPS_URL =
  "https://yandex.by/maps/?" +
  new URLSearchParams({ pt: OFFICE_COORDS, z: "17", l: "map" });
