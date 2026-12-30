// The visitor's cookie choice, as a tiny external store for
// useSyncExternalStore. Persisted in localStorage; when storage is blocked
// (private mode, strict settings) the choice lives in memory for this visit.
// Changes in this tab fire CHANGE_EVENT; other tabs get the native `storage`
// event.
//
// "accepted" — optional third-party embeds (Yandex Maps) may load.
// "declined" — they stay off; the visitor can still load one on demand.
// "unset"    — no choice yet: the banner shows and optional embeds stay off.
// "unknown"  — server render / prerender, where there is no browser storage.

export type ConsentChoice = "accepted" | "declined" | "unset" | "unknown";

const STORAGE_KEY = "maxxtour-cookie-consent";
const CHANGE_EVENT = "maxxtour-cookie-consent-change";

let choiceInMemory: "accepted" | "declined" | null = null;

const notify = () => window.dispatchEvent(new Event(CHANGE_EVENT));

export const subscribeConsent = (onChange: () => void) => {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
};

export const getConsent = (): ConsentChoice => {
  if (choiceInMemory) return choiceInMemory;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "declined" || stored === "accepted") return stored;
    return "unset";
  } catch {
    return "unset";
  }
};

export const getServerConsent = (): ConsentChoice => "unknown";

const setConsent = (choice: "accepted" | "declined") => {
  choiceInMemory = choice;
  try {
    window.localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    // Can't persist — the in-memory value covers this visit.
  }
  notify();
};

export const acceptConsent = () => setConsent("accepted");
export const declineConsent = () => setConsent("declined");

export const resetConsent = () => {
  choiceInMemory = null;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Nothing stored to remove.
  }
  notify();
};
