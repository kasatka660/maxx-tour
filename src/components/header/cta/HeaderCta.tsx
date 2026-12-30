"use client";

import React, { useContext } from "react";
import "./HeaderCta.css";
import { ConsultationModalContext } from "../../../utils/context/consultation-modal";

interface HeaderCtaProps {
  className?: string;
  // Called after the click — e.g. to close the mobile menu behind the modal.
  onClick?: () => void;
}

// Compact "Получить консультацию" button shown in the desktop nav and the
// mobile menu. Opens the shared consultation modal.
const HeaderCta: React.FC<HeaderCtaProps> = ({ className = "", onClick }) => {
  const { open } = useContext(ConsultationModalContext);

  return (
    <button
      type="button"
      className={`header-cta ${className}`}
      onClick={() => {
        open();
        onClick?.();
      }}
    >
      Получить консультацию
    </button>
  );
};

export default HeaderCta;
