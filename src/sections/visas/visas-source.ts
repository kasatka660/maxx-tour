// Turns rows of the `visas` sheet tab into `Visa` objects.
//
// Everything here is deliberately forgiving: a spreadsheet is edited by hand, so
// a row with a missing cell must degrade rather than break the page. A row
// without the basics (id, country, price, term) is dropped; a row whose detail
// cells are incomplete still renders its card, and the modal falls back to its
// generic "оставьте заявку" text.

import type { Visa, VisaDetails } from "./visa-card/VisaCard";
import { fallbackVisas } from "./visas-fallback";
import { fetchSheetRows } from "../../utils/sheet/fetch-sheet";
import type { CsvRow } from "../../utils/sheet/csv";

// The `gid=` of the published `visas` tab. The first tab of a sheet is always 0.
const VISAS_GID = "0";

// Both URL columns are rendered as `href`s in VisaModal, so a cell has to look
// like a real link before it is trusted — a stray `javascript:` or a half-typed
// address should not reach the markup.
const isHttpUrl = (value: string) => /^https:\/\/|^http:\/\//i.test(value);

const toDetails = (row: CsvRow): VisaDetails | undefined => {
  const cities = (row.cities ?? "")
    .split(",")
    .map((city) => city.trim())
    .filter(Boolean);

  const {
    submission,
    reviewPlace,
    reviewTerm,
    consularFee,
    serviceFee,
    payment,
  } = row;

  const complete =
    cities.length > 0 &&
    submission &&
    reviewPlace &&
    reviewTerm &&
    consularFee &&
    serviceFee &&
    payment &&
    isHttpUrl(row.registrationUrl ?? "") &&
    isHttpUrl(row.documentsUrl ?? "");

  if (!complete) return undefined;

  return {
    cities,
    submission,
    reviewPlace,
    reviewTerm,
    registrationUrl: row.registrationUrl,
    documentsUrl: row.documentsUrl,
    consularFee,
    serviceFee,
    payment,
  };
};

const toVisa = (row: CsvRow): Visa | null => {
  const { id, country, price, term } = row;
  if (!id || !country || !price || !term) return null;

  return {
    id,
    country,
    // A missing flag only costs the card its emoji, so it is not worth
    // dropping the row over.
    flag: row.flag ?? "",
    price,
    term,
    details: toDetails(row),
  };
};

/**
 * The visa cards to render: the published sheet when it is readable, otherwise
 * the content committed in `visas-fallback.ts`.
 */
export const getVisas = async (): Promise<Visa[]> => {
  const rows = await fetchSheetRows(VISAS_GID);
  if (!rows) return fallbackVisas;

  const seen = new Set<string>();
  const visas = rows.reduce<Visa[]>((accumulated, row) => {
    const visa = toVisa(row);
    // `id` is the React list key, so a duplicated row must not produce two
    // cards with the same one. First occurrence wins.
    if (visa && !seen.has(visa.id)) {
      seen.add(visa.id);
      accumulated.push(visa);
    }
    return accumulated;
  }, []);

  if (visas.length === 0) {
    console.error(
      "No usable rows in the visas sheet tab — check the header row matches the expected column names. Using built-in content.",
    );
    return fallbackVisas;
  }

  return visas;
};
