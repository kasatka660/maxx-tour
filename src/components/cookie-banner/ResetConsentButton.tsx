"use client";

import React from "react";
import { resetConsent } from "./consent-store";

// Used on /cookie-policy: clears the stored choice so the notice shows again.
const ResetConsentButton: React.FC<{ className?: string }> = ({
  className,
}) => (
  <button type="button" className={className} onClick={resetConsent}>
    Изменить выбор
  </button>
);

export default ResetConsentButton;
