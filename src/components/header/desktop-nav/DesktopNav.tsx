import React from "react";
import NavLinks from "../nav/NavLinks";
import HeaderCta from "../cta/HeaderCta";

// Horizontal nav shown from the md breakpoint up, ending in the consultation CTA.
const DesktopNav: React.FC = () => (
  <nav className="ml-auto hidden items-center gap-6 md:flex" id="nav">
    <NavLinks />
    <HeaderCta />
  </nav>
);

export default DesktopNav;
