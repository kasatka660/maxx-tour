"use client";

import { useSyncExternalStore } from "react";
import {
  getConsent,
  getServerConsent,
  subscribeConsent,
  type ConsentChoice,
} from "./consent-store";

// The visitor's current cookie choice; re-renders when it changes (here or in
// another tab). "unknown" during prerender and the first hydration pass.
export const useConsent = (): ConsentChoice =>
  useSyncExternalStore(subscribeConsent, getConsent, getServerConsent);
