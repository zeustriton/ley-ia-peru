import { COMPLIANCE_CONTROLS, type ComplianceControl } from "../data/leyIaData";
import { computeReadiness } from "../lib/metrics";

interface AssessmentViewProps {
  checkedControls: string[];
  onToggleControl: (id: string) => void;
  onReset: () => void;
}

const DOMAINS: ComplianceControl["domain"][] = [
  "Gobernanza",
  "Riesgos y Datos",
  "Transparencia y Supervisión",
  "Seguridad y Trazabilidad",
];

export function AssessmentView({ checkedControls, onToggleControl, onReset }: AssessmentViewProps) {
  const readiness = computeReadiness(checkedControls);
  const checkedSet = new Set(checkedControls);

  return (
    <div style={{ display: "grid", gap: 36 }}>
      <section>
        <div className="editorial-heading-row">
          <div>
            <p className="kicker" style={{ marginBottom: 6 }}>
              Hoja de auditoría interna
            </p>
            <h2 className="editorial-h2">
              Preparación normativa: {readiness.percentage}% — {readiness.maturityLabel}
            </h2>
          </div>
          <button type="button" className="btn-outline" onClick={onReset}>
            Limpiar marcas
          </button>
        </div>
        <p style={{ margin: "0 0 12px", color: "var(--ink-soft)", fontSize: "0.92rem" }}>
          {readiness.completedCount} de {readiness.totalCount} controles cumplidos. Los puntajes se
          ponderan por criticidad y se guardan localmente en tu navegador.
        </p>
        <div className="rule-progress" aria-label={`Progreso ${readiness.percentage}%`}>
          <div className="rule-progress-fill" style={{ width: `${readiness.percentage}%` }} />
        </div>
      </section>

      <div className="two-col">
        {DOMAINS.map((domain) => {
          const items = COMPLIANCE_CONTROLS.filter((c) => c.domain === domain);
          const score = readiness.domains.find((d) => d.domain === domain);
          return (
            <section key={domain}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  borderBottom: "1px solid var(--rule-strong)",
                  paddingBottom: 8,
                  marginBottom: 4,
                }}
              >
                <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.2rem", margin: 0 }}>
                  {domain}
                </h3>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    color: "var(--crimson)",
                  }}
                >
                  {score?.percentage ?? 0}%
                </span>
              </div>
              <div>
                {items.map((ctrl) => (
                  <label key={ctrl.id} className="ruled-row">
                    <input
                      type="checkbox"
                      checked={checkedSet.has(ctrl.id)}
                      onChange={() => onToggleControl(ctrl.id)}
                    />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: "0.92rem", color: "var(--ink)" }}>{ctrl.title}</div>
                      <div
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.7rem",
                          color: "var(--ink-muted)",
                          marginTop: 3,
                        }}
                      >
                        {ctrl.reference} · Peso {ctrl.weight}
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
