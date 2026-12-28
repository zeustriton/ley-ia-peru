import { REGULATORY_TIMELINE, RISK_TIERS } from "../data/leyIaData";

interface OverviewViewProps {
  onNavigate: (tab: "explorer" | "assessment" | "quiz" | "dashboard") => void;
  readinessPct: number;
  quizCount: number;
}

export function OverviewView({ onNavigate, readinessPct, quizCount }: OverviewViewProps) {
  return (
    <div>
      <section className="front-grid">
        <div>
          <p className="kicker">Dossier normativo · Rectoría PCM / SGTD</p>
          <h2 className="lead-headline">
            Guía práctica de la Ley de Inteligencia Artificial del Perú y su Reglamento.
          </h2>
          <p className="lead-deck">
            Una lectura estructurada de la Ley N.° 31814 y el D.S. N.° 115-2025-PCM para equipos
            técnicos, legales y directivos: principios éticos, niveles de riesgo, plazos de
            adecuación, evaluación de madurez y cuestionarios verificables.
          </p>
          <div className="action-row">
            <button type="button" className="btn-editorial" onClick={() => onNavigate("explorer")}>
              Abrir guía y simulador
            </button>
            <button type="button" className="btn-outline" onClick={() => onNavigate("assessment")}>
              Iniciar autoevaluación
            </button>
            <button type="button" className="text-cta" onClick={() => onNavigate("quiz")}>
              Tomar cuestionario de 10 preguntas →
            </button>
          </div>
        </div>

        <aside className="briefing-rail" aria-label="Resumen de estado y cifras clave">
          <div>
            <p className="briefing-label">Tu índice de preparación actual</p>
            <p className="briefing-score">{readinessPct}%</p>
            <div className="briefing-bar-track">
              <div className="briefing-bar-fill" style={{ width: `${readinessPct}%` }} />
            </div>
            <p style={{ fontSize: "0.78rem", color: "#a9b0bd", margin: "10px 0 0" }}>
              {quizCount === 0
                ? "Sin cuestionarios registrados aún en este navegador."
                : `${quizCount} evaluación(es) registrada(s) en tu tablero local.`}
            </p>
          </div>

          <div className="briefing-meta-grid">
            <div>
              <p className="briefing-stat-num">31814</p>
              <p className="briefing-stat-lbl">Ley marco (2023)</p>
            </div>
            <div>
              <p className="briefing-stat-num">115-2025</p>
              <p className="briefing-stat-lbl">Decreto Supremo PCM</p>
            </div>
            <div>
              <p className="briefing-stat-num">3 niveles</p>
              <p className="briefing-stat-lbl">Clasificación de riesgo</p>
            </div>
            <div>
              <p className="briefing-stat-num">90 días</p>
              <p className="briefing-stat-lbl">Hábiles para vigencia</p>
            </div>
          </div>
        </aside>
      </section>

      <section>
        <div className="editorial-heading-row">
          <h3 className="editorial-h2">Cronología regulatoria</h3>
          <p className="editorial-meta">2023 — 2029</p>
        </div>
        <div className="ledger-timeline">
          {REGULATORY_TIMELINE.map((item) => (
            <article key={item.date} className="ledger-step">
              <p className="ledger-date">{item.date}</p>
              <h4 className="ledger-title">{item.title}</h4>
              <p className="ledger-text">{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <div className="editorial-heading-row">
          <h3 className="editorial-h2">Matriz de niveles de riesgo</h3>
          <p className="editorial-meta">D.S. N.° 115-2025-PCM</p>
        </div>
        <div className="legal-table-wrap">
          <table className="legal-table">
            <thead>
              <tr>
                <th style={{ width: "22%" }}>Categoría</th>
                <th style={{ width: "30%" }}>Definición</th>
                <th style={{ width: "26%" }}>Ejemplos representativos</th>
                <th style={{ width: "22%" }}>Exigencia principal</th>
              </tr>
            </thead>
            <tbody>
              {RISK_TIERS.map((tier) => {
                const tagCls =
                  tier.level === "prohibited"
                    ? "tag-prohibited"
                    : tier.level === "high"
                      ? "tag-high"
                      : "tag-acceptable";
                return (
                  <tr key={tier.level}>
                    <td>
                      <span className={`tag ${tagCls}`}>{tier.label}</span>
                    </td>
                    <td style={{ color: "var(--ink)" }}>{tier.definition}</td>
                    <td style={{ color: "var(--ink-soft)" }}>{tier.examples[0]}</td>
                    <td style={{ color: "var(--ink-soft)" }}>{tier.obligations[0]}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
