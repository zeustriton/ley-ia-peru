import { ArrowRight, BookOpen, CheckSquare, BarChart3, ShieldAlert } from "lucide-react";
import { KEY_METRICS, REGULATORY_TIMELINE, RISK_TIERS } from "../data/leyIaData";

interface OverviewViewProps {
  onNavigate: (tab: "explorer" | "assessment" | "quiz" | "dashboard") => void;
  readinessPct: number;
  quizCount: number;
}

export function OverviewView({ onNavigate, readinessPct, quizCount }: OverviewViewProps) {
  return (
    <div>
      <section className="hero">
        <p className="eyebrow">Marco normativo · República del Perú</p>
        <h1 className="hero-title">Entiende, evalúa y mide la Ley de Inteligencia Artificial del Perú.</h1>
        <p className="hero-lead">
          Síntesis editorial y herramientas prácticas sobre la <strong>Ley N.° 31814</strong> y su
          Reglamento (<strong>D.S. N.° 115-2025-PCM</strong>): principios rectores, clasificador de
          riesgos, autoevaluación de cumplimiento, cuestionarios y tablero de seguimiento.
        </p>
        <div className="hero-actions">
          <button className="btn btn-crimson" onClick={() => onNavigate("explorer")}>
            <BookOpen size={16} /> Explorar la ley <ArrowRight size={15} />
          </button>
          <button className="btn btn-primary" onClick={() => onNavigate("assessment")}>
            <CheckSquare size={16} /> Medir mi cumplimiento ({readinessPct}%)
          </button>
          <button className="btn" onClick={() => onNavigate("dashboard")}>
            <BarChart3 size={16} /> Ver dashboard ({quizCount} eval.)
          </button>
        </div>
      </section>

      <div className="kpi-grid">
        {KEY_METRICS.map((m) => (
          <div key={m.label} className="kpi-card">
            <p className="kpi-label">{m.label}</p>
            <p className="kpi-value">{m.value}</p>
            <p className="kpi-note">{m.note}</p>
          </div>
        ))}
      </div>

      <section className="card" style={{ marginBottom: 24 }}>
        <div className="section-header">
          <div>
            <h2 className="section-title">Línea de tiempo regulatoria</h2>
            <p className="section-subtitle">Hitos desde la promulgación hasta la adecuación sectorial progresiva.</p>
          </div>
        </div>
        <div className="timeline">
          {REGULATORY_TIMELINE.map((item) => (
            <div key={item.date} className="timeline-item">
              <p className="timeline-date">{item.date}</p>
              <p className="timeline-heading">{item.title}</p>
              <p className="timeline-text">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="section-header">
          <div>
            <h2 className="section-title">Los tres niveles de riesgo</h2>
            <p className="section-subtitle">Clasificación central del Reglamento D.S. N.° 115-2025-PCM.</p>
          </div>
        </div>
        <div className="three-col">
          {RISK_TIERS.map((tier) => (
            <article key={tier.level} className="card">
              <span className={`badge ${tier.badgeClass}`} style={{ marginBottom: 12 }}>
                <ShieldAlert size={12} /> {tier.label}
              </span>
              <p style={{ fontSize: "0.9rem", color: "var(--ink)", margin: "0 0 12px" }}>{tier.definition}</p>
              <p className="kpi-label" style={{ marginBottom: 6 }}>Ejemplos clave</p>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: "0.84rem", color: "var(--ink-secondary)" }}>
                {tier.examples.slice(0, 3).map((ex) => (
                  <li key={ex} style={{ marginBottom: 4 }}>{ex}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
