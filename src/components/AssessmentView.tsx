import { RotateCcw } from "lucide-react";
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
    <div style={{ display: "grid", gap: 24 }}>
      <section className="card">
        <div className="section-header" style={{ marginBottom: 14 }}>
          <div>
            <p className="eyebrow">Autoevaluación de madurez</p>
            <h2 className="section-title">Índice de preparación normativa: {readiness.percentage}%</h2>
            <p className="section-subtitle">
              Estado: <strong>{readiness.maturityLabel}</strong> ({readiness.completedCount} de {readiness.totalCount} controles cumplidos). Los resultados se guardan en tu navegador y alimentan el Dashboard.
            </p>
          </div>
          <button type="button" className="btn" onClick={onReset}>
            <RotateCcw size={15} /> Reiniciar
          </button>
        </div>
        <div className="progress-track" aria-label={`Progreso ${readiness.percentage}%`}>
          <div className="progress-fill" style={{ width: `${readiness.percentage}%` }} />
        </div>
      </section>

      <div className="two-col">
        {DOMAINS.map((domain) => {
          const items = COMPLIANCE_CONTROLS.filter((c) => c.domain === domain);
          const score = readiness.domains.find((d) => d.domain === domain);
          return (
            <section key={domain} className="card">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
                <h3 className="check-group-title" style={{ margin: 0 }}>{domain}</h3>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.78rem", color: "var(--crimson)", fontWeight: 600 }}>
                  {score?.percentage ?? 0}%
                </span>
              </div>
              <div>
                {items.map((ctrl) => (
                  <label key={ctrl.id} className="check-item">
                    <input
                      type="checkbox"
                      checked={checkedSet.has(ctrl.id)}
                      onChange={() => onToggleControl(ctrl.id)}
                    />
                    <div>
                      <div style={{ fontSize: "0.9rem", color: "var(--ink)" }}>{ctrl.title}</div>
                      <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--ink-muted)", marginTop: 2 }}>
                        Ref: {ctrl.reference} · Peso {ctrl.weight} pts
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
