// Minimal RFC 4180 CSV reader, enough for what Google Sheets emits from
// "Publish to web → CSV". Hand-rolled rather than a dependency: the format is
// small, and the only awkward parts (quoted cells containing commas or
// newlines, doubled quotes as an escape) are handled below.

export type CsvRow = Record<string, string>;

// Splits the text into rows of raw cells. Line endings are normalised up front,
// so only `\n` has to be handled here — including inside quoted cells, where a
// newline is data rather than a row break.
const splitCells = (input: string): string[][] => {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;

  for (let i = 0; i < input.length; i++) {
    const char = input[i];

    if (quoted) {
      // A doubled quote inside a quoted cell is a literal quote; a single one
      // closes the cell.
      if (char === '"') {
        if (input[i + 1] === '"') {
          cell += '"';
          i++;
        } else {
          quoted = false;
        }
        continue;
      }
      cell += char;
      continue;
    }

    if (char === '"') {
      quoted = true;
    } else if (char === ",") {
      row.push(cell);
      cell = "";
    } else if (char === "\n") {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += char;
    }
  }

  // Trailing cell, unless the text ended with a clean row break.
  if (cell !== "" || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }

  return rows;
};

// Reads the first row as the header and keys every later row by column name, so
// columns can be reordered or added in the sheet without touching the code.
// Renaming a header is the one change that breaks the contract.
export const parseCsv = (text: string): CsvRow[] => {
  const normalised = text
    // Google prefixes a byte-order mark; left in place it would become part of
    // the first header name.
    .replace(/^\uFEFF/, "")
    .replace(/\r\n?/g, "\n");

  const [header, ...body] = splitCells(normalised);
  if (!header) return [];

  const columns = header.map((name) => name.trim());

  return (
    body
      // Google pads the published range with empty rows below the real content.
      .filter((cells) => cells.some((cell) => cell.trim() !== ""))
      .map((cells) => {
        const row: CsvRow = {};
        columns.forEach((name, index) => {
          if (name) row[name] = (cells[index] ?? "").trim();
        });
        return row;
      })
  );
};
