import TourvisorModule from "../../components/tourvisor-module/TourvisorModule";
import "./Tours.css";

type ToursProps = {
  /** Tourvisor module to show; see ./modules.ts. */
  moduleId: number;
  /**
   * "overlap" (home page): the card is pulled up over the hero above it.
   * "standalone" (/tours): no hero, so the card sits in normal flow.
   */
  variant?: "overlap" | "standalone";
};

// Tourvisor tour-search widget. The module is domain-locked in the Tourvisor
// account, so it only renders on registered domains (maxxtour.by), not localhost.
export default function Tours({ moduleId, variant = "overlap" }: ToursProps) {
  return (
    <section className={`tours-section tours-section--${variant}`} id="tours">
      <div className="container">
        <div className="tours-card">
          <TourvisorModule moduleId={moduleId} />
        </div>
      </div>
    </section>
  );
}
