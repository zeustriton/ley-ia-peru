import { useState } from "react";
import { PRINCIPLES, RISK_TIERS } from "../data/leyIaData";
import { classifyRisk } from "../lib/metrics";

export function ExplorerView() {
  const [openId, setOpenId] = useState<string>(PRINCIPLES[0]?.id ?? "");
  const [socialScoring, setSocialScoring] = useState(false);
  const [criticalRights, setCriticalRights] = useState(true);
  const [interactsPublic, setInteractsPublic] = useState(true);
  const [personalData, setPersonalData] = useState(true);

  const sim = classifyRisk({
    socialScoringOrBiometric: socialScoring,
    affectsCriticalRights: criticalRights,
    interactsWithPublic: interactsPublic,
    processesPersonalData: personalData,
  });

  const tagCls =
    sim.level === "prohibited"
      ? "tag-prohibited"
      : sim.level === "high"
        ? "tag-high"
        : "tag-acceptable";

  return (
    <div style={{ display: "grid", gap: 48 }}>
      <section>
        <div className="editorial-heading-row">
          <h2 className="editorial-h2">Clasificador orientativo de riesgo</h2>
          <p className="editorial-meta">Evaluación preliminar de 4 criterios</p>
        </div>

        <div className="split-grid">
          <div style={{ borderTop: "1px solid var(--rule)" }}>
            <label className="ruled-row">
              <input
                type="checkbox"
                checked={socialScoring}
                onChange={(e) => setSocialScoring(e.target.checked)}
              />
              <span>
                <strong>Manipulación grave, perfilado social masivo o biometría remota</strong> sin
                base legal tasada.
              </span>
            </label>
            <label className="ruled-row">
              <input
                type="checkbox"
                checked={criticalRights}
                onChange={(e) => setCriticalRights(e.target.checked)}
              />
              <span>
                <strong>Afecta crédito, empleo, salud, educación, justicia</strong> o infraestructura
                crítica.
              </span>
            </label>
            <label className="ruled-row">
              <input
                type="checkbox"
                checked={interactsPublic}
                onChange={(e) => setInteractsPublic(e.target.checked)}
              />
              <span>
                <strong>Interactúa directamente con ciudadanos o clientes</strong> (ej. asistente
                virtual).
              </span>
            </label>
            <label className="ruled-row">
              <input
                type="checkbox"
                checked={personalData}
                onChange={(e) => setPersonalData(e.target.checked)}
              />
              <span>
                <strong>Procesa o entrena con datos personales</strong> sujetos a la Ley N.° 29733.
              </span>
            </label>
          </div>

          <aside className="panel-ruled">
            <p className="editorial-meta" style={{ marginBottom: 10 }}>
              Clasificación sugerida
            </p>
            <span className={`tag ${tagCls}`} style={{ marginBottom: 14 }}>
              {sim.title}
            </span>
            <p style={{ margin: "0 0 16px", fontSize: "0.94rem", color: "var(--ink)" }}>
              {sim.reason}
            </p>
            <p className="editorial-meta" style={{ marginBottom: 8 }}>
              Obligaciones clave
            </p>
            <ul style={{ margin: 0, paddingLeft: 18, fontSize: "0.86rem", color: "var(--ink-soft)" }}>
              {RISK_TIERS.find((t) => t.level === sim.level)?.obligations.map((o) => (
                <li key={o} style={{ marginBottom: 5 }}>
                  {o}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section>
        <div className="editorial-heading-row">
          <h2 className="editorial-h2">Los 12 principios rectores</h2>
          <p className="editorial-meta">Art. 7 · D.S. N.° 115-2025-PCM</p>
        </div>
        <div>
          {PRINCIPLES.map((p) => {
            const isOpen = openId === p.id;
            return (
              <div key={p.id} className="principle-row">
                <button
                  type="button"
                  className="principle-btn"
                  onClick={() => setOpenId(isOpen ? "" : p.id)}
                  aria-expanded={isOpen}
                >
                  <span className="principle-code">{p.code}</span>
                  <span className="principle-title">{p.title}</span>
                  <span className="principle-toggle">{isOpen ? "−" : "+"}</span>
                </button>
                {isOpen && (
                  <div className="principle-detail">
                    <p style={{ margin: "0 0 8px", color: "var(--ink)" }}>{p.summary}</p>
                    <p style={{ margin: 0 }}>
                      <strong>Aplicación práctica:</strong> {p.example}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
