"use client";

import Script from "next/script";

// Globals set by Tourvisor's scripts. init.js loads core.min.js
// asynchronously, and core defines TV.loadModules, which scans the page for
// `.tv-moduleid-*` placeholders and initialises them.
declare global {
  interface Window {
    TV?: {
      loadModules?: () => void;
    };
  }
}

const TOURVISOR_INIT_SRC = "https://tourvisor.ru/module/init.js";

type TourvisorModuleProps = {
  moduleId: number;
  /** Tourvisor's widget type class, e.g. "tv-search-form". */
  type?: string;
};

// A Tourvisor widget placeholder plus its loader. next/script loads a given
// src only once per session, so after a client-side navigation init.js does
// not run again and a freshly mounted placeholder would stay empty. onReady
// covers that: next/script calls it on every mount once the script has loaded
// (and only once per mount, even under StrictMode), and by then Tourvisor's
// core has defined TV.loadModules, which picks up the new placeholder. On the
// very first load TV does not exist yet — core is still loading — so the call
// is a no-op and core initialises the placeholder itself when it arrives.
export default function TourvisorModule({
  moduleId,
  type = "tv-search-form",
}: TourvisorModuleProps) {
  return (
    <>
      <div className={`${type} tv-moduleid-${moduleId}`}></div>
      <Script
        src={TOURVISOR_INIT_SRC}
        strategy="afterInteractive"
        onReady={() => window.TV?.loadModules?.()}
      />
    </>
  );
}
