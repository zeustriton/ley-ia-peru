import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { SECTOR_TIMELINE } from "../data/leyIaData";
import { computeReadiness } from "../lib/metrics";
import type { QuizAttempt } from "../lib/storage";

interface DashboardViewProps {
  checkedControls: string[];
  quizHistory: QuizAttempt[];
}

export function DashboardView({ checkedControls, quizHistory }: DashboardViewProps) {
  const readiness = computeReadiness(checkedControls);
  const avgQuiz =
    quizHistory.length === 0
      ? null
      : Math.round(quizHistory.reduce((acc, q) => acc + q.percentage, 0) / quizHistory.length);
  const bestQuiz =
    quizHistory.length === 0
      ? null
      : Math.max(...quizHistory.map((q) => q.percentage));

  const domainChartData = readiness.domains.map((d) => ({
    name: d.domain.replace(" y ", " / "),
    pct: d.percentage,
  }));

  return (
    <div style={{ display: "grid", gap: 24 }}>
      <div className="section-header" style={{ marginBottom: 0 }}>
        <div>
          <p className="eyebrow">Tablero de mediciones</p>
          <h2 className="section-title">Dashboard de preparación y aprendizaje</h2>
          <p className="section-subtitle">Datos en tiempo real basados en tu autoevaluación y tus intentos del cuestionario.</p>
        </div>
      </div>

      <div className="kpi-grid" style={{ marginBottom: 0 }}>
        <div className="kpi-card">
          <p className="kpi-label">Preparación global</p>
          <p className="kpi-value">{readiness.percentage}%</p>
          <p className="kpi-note">{readiness.maturityLabel}</p>
        </div>
        <div className="kpi-card">
          <p className="kpi-label">Controles listos</p>
          <p className="kpi-value">{readiness.completedCount}/{readiness.totalCount}</p>
          <p className="kpi-note">4 dominios regulatorios</p>
        </div>
        <div className="kpi-card">
          <p className="kpi-label">Promedio Quiz</p>
          <p className="kpi-value">{avgQuiz !== null ? `${avgQuiz}%` : "—"}</p>
          <p className="kpi-note">{quizHistory.length} intento(s) registrado(s)</p>
        </div>
        <div className="kpi-card">
          <p className="kpi-label">Mejor puntaje Quiz</p>
          <p className="kpi-value">{bestQuiz !== null ? `${bestQuiz}%` : "—"}</p>
          <p className="kpi-note">Meta recomendada: ≥80%</p>
        </div>
      </div>

      <div className="two-col">
        <section className="card">
          <h3 className="check-group-title">Madurez por dominio (%)</h3>
          <div style={{ width: "100%", height: 270 }}>
            <ResponsiveContainer>
              <BarChart data={domainChartData} layout="vertical" margin={{ left: 12, right: 20, top: 8, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e3ddd2" />
                <XAxis type="number" domain={[0, 100]} tick={{ fill: "#6b7280", fontSize: 12 }} />
                <YAxis type="category" dataKey="name" width={135} tick={{ fill: "#14181f", fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    background: "#ffffff",
                    border: "1px solid #e3ddd2",
                    borderRadius: 6,
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="pct" name="Cumplimiento (%)" fill="#8e1b24" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="card">
          <h3 className="check-group-title">Ventanas de adecuación sectorial (años)</h3>
          <div style={{ width: "100%", height: 270 }}>
            <ResponsiveContainer>
              <BarChart data={SECTOR_TIMELINE} margin={{ left: 0, right: 16, top: 8, bottom: 24 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e3ddd2" />
                <XAxis dataKey="sector" tick={{ fill: "#14181f", fontSize: 11 }} interval={0} angle={-15} textAnchor="end" />
                <YAxis domain={[0, 4]} ticks={[0, 1, 2, 3, 4]} tick={{ fill: "#6b7280", fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    background: "#ffffff",
                    border: "1px solid #e3ddd2",
                    borderRadius: 6,
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="years" name="Plazo (años)" fill="#2c3e55" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      <section className="card">
        <h3 className="check-group-title">Historial de cuestionarios</h3>
        {quizHistory.length === 0 ? (
          <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--ink-secondary)" }}>
            Aún no has completado un cuestionario. Ve a la pestaña <strong>Cuestionario</strong> para registrar tu primera medición.
          </p>
        ) : (
          <div style={{ display: "grid", gap: 20 }}>
            <div style={{ width: "100%", height: 220 }}>
              <ResponsiveContainer>
                <LineChart
                  data={quizHistory.map((q, i) => ({
                    attempt: `#${i + 1}`,
                    pct: q.percentage,
                  }))}
                  margin={{ left: 0, right: 20, top: 8, bottom: 8 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e3ddd2" />
                  <XAxis dataKey="attempt" tick={{ fill: "#14181f", fontSize: 12 }} />
                  <YAxis domain={[0, 100]} tick={{ fill: "#6b7280", fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      background: "#ffffff",
                      border: "1px solid #e3ddd2",
                      borderRadius: 6,
                      fontSize: 12,
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="pct"
                    name="Puntaje (%)"
                    stroke="#8e1b24"
                    strokeWidth={2.5}
                    dot={{ r: 4, fill: "#8e1b24" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.88rem" }}>
                <thead>
                  <tr style={{ borderBottom: "1px solid var(--border-strong)", textAlign: "left" }}>
                    <th style={{ padding: "8px 6px", fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--ink-muted)" }}>FECHA</th>
                    <th style={{ padding: "8px 6px", fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--ink-muted)" }}>ACIERTOS</th>
                    <th style={{ padding: "8px 6px", fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--ink-muted)" }}>RESULTADO</th>
                  </tr>
                </thead>
                <tbody>
                  {[...quizHistory].reverse().map((attempt) => (
                    <tr key={attempt.id} style={{ borderBottom: "1px solid var(--border)" }}>
                      <td style={{ padding: "10px 6px", fontFamily: "var(--font-mono)", fontSize: "0.8rem" }}>
                        {new Date(attempt.dateIso).toLocaleString("es-PE")}
                      </td>
                      <td style={{ padding: "10px 6px" }}>{attempt.score} / {attempt.total}</td>
                      <td style={{ padding: "10px 6px", fontWeight: 600, color: attempt.percentage >= 80 ? "var(--forest)" : "var(--crimson)" }}>
                        {attempt.percentage}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
