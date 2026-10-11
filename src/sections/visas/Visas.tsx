import "./Visas.css";
import VisaCard from "./visa-card/VisaCard";
import { getVisas } from "./visas-source";

// Async server component: the visa list comes from the published content sheet
// at build time and is refreshed in the background by the revalidate window in
// fetch-sheet.ts. The page stays prerendered.
const Visas = async () => {
  const visas = await getVisas();

  return (
    <section className="visas-container" id="visas">
      <div className="container container-padded">
        <div className="visas-header items-center text-center mb-12">
          <h2>Визы</h2>
          <p>
            Поможем оформить визы в страны Шенгена, США и Великобританию —
            быстро и без хлопот.
          </p>
        </div>

        <div className="visas-grid">
          {visas.map((visa) => (
            <VisaCard key={visa.id} {...visa} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Visas;
