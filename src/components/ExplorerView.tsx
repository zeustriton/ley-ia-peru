import { useState } from "react";
import { ChevronDown, ChevronUp, ShieldAlert } from "lucide-react";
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

  const badgeClass =
    sim.level === "prohibited" ? "badge-prohibited" : sim.level === "high" ? "badge-high" : "badge-acceptable";

  return (
    <div style={{ display: "grid", gap: 28 }}>
      <section className="card">
        <div className="section-header">
          <div>
            <p className="eyebrow">Simulador práctico</p>
            <h2 className="section-title">¿En qué nivel de riesgo cae tu sistema de IA?</h2>
            <p className="section-subtitle">Marca las características de tu proyecto para obtener una clasificación orientativa.</p>
          </div>
        </div>
        <div className="two-col" style={{ alignItems: "start" }}>
          <div>
            <label className="check-item">
              <input type="checkbox" checked={socialScoring} onChange={(e) => setSocialScoring(e.target.checked)} />
              <span><strong>Manipulación grave, perfilado social masivo o biometría remota</strong> sin base legal tasada.</span>
            </label>
            <label className="check-item">
              <input type="checkbox" checked={criticalRights} onChange={(e) => setCriticalRights(e.target.checked)} />
              <span><strong>Afecta crédito, empleo, salud, educación, justicia</strong> o infraestructura crítica.</span>
            </label>
            <label className="check-item">
              <input type="checkbox" checked={interactsPublic} onChange={(e) => setInteractsPublic(e.target.checked)} />
              <span><strong>Interactúa directamente con ciudadanos o clientes</strong> (ej. asistente virtual).</span>
            </label>
            <label className="check-item">
              <input type="checkbox" checked={personalData} onChange={(e) => setPersonalData(e.target.checked)} />
              <span><strong>Procesa o entrena con datos personales</strong> sujetos a la Ley N.° 29733.</span>
            </label>
          </div>
          <div style={{ background: "var(--surface-muted)", border: "1px solid var(--border)", borderRadius: "var(--radius-md)", padding: 20 }}>
            <p className="kpi-label" style={{ marginBottom: 10 }}>Resultado orientativo</p>
            <span className={`badge ${badgeClass}`} style={{ marginBottom: 12 }}>
              <ShieldAlert size={13} /> {sim.title}
            </span>
            <p style={{ margin: "0 0 12px", fontSize: "0.92rem", color: "var(--ink)" }}>{sim.reason}</p>
            <p className="kpi-label" style={{ marginBottom: 6 }}>Obligaciones principales</p>
            <ul style={{ margin: 0, paddingLeft: 18, fontSize: "0.85rem", color: "var(--ink-secondary)" }}>
              {RISK_TIERS.find((t) => t.level === sim.level)?.obligations.map((o) => (
                <li key={o} style={{ marginBottom: 4 }}>{o}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section>
        <div className="section-header">
          <div>
            <p className="eyebrow">Guía didáctica</p>
            <h2 className="section-title">Los 7 principios rectores</h2>
            <p className="section-subtitle">Haz clic en cada principio para ver un ejemplo aplicado al entorno real.</p>
          </div>
        </div>
        <div style={{ display: "grid", gap: 10 }}>
          {PRINCIPLES.map((p) => {
            const isOpen = openId === p.id;
            return (
              <div key={p.id} className="principle-card">
                <button
                  type="button"
                  className="principle-trigger"
                  onClick={() => setOpenId(isOpen ? "" : p.id)}
                  aria-expanded={isOpen}
                >
                  <div>
                    <span className="principle-index">{p.code}</span>
                    <span className="principle-name">{p.title}</span>
                  </div>
                  {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </button>
                {isOpen && (
                  <div className="principle-body">
                    <p style={{ margin: "14px 0 8px", color: "var(--ink)" }}>{p.summary}</p>
                    <p style={{ margin: 0 }}>
                      <strong>Ejemplo práctico:</strong> {p.example}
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
