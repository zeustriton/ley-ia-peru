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
    quizHistory.length === 0 ? null : Math.max(...quizHistory.map((q) => q.percentage));

  const domainChartData = readiness.domains.map((d) => ({
    name: d.domain.replace(" y ", " / "),
    pct: d.percentage,
  }));

  return (
    <div style={{ display: "grid", gap: 38 }}>
      <div className="editorial-heading-row" style={{ marginBottom: 0 }}>
        <h2 className="editorial-h2">Tablero de mediciones</h2>
        <p className="editorial-meta">Datos locales en tiempo real</p>
      </div>

      <div className="metric-strip" style={{ marginBottom: 0 }}>
        <div className="metric-cell">
          <p className="metric-cell-label">Preparación global</p>
          <p className="metric-cell-value">{readiness.percentage}%</p>
          <p className="metric-cell-note">{readiness.maturityLabel}</p>
        </div>
        <div className="metric-cell">
          <p className="metric-cell-label">Controles cumplidos</p>
          <p className="metric-cell-value">
            {readiness.completedCount}/{readiness.totalCount}
          </p>
          <p className="metric-cell-note">4 dominios ponderados</p>
        </div>
        <div className="metric-cell">
          <p className="metric-cell-label">Promedio cuestionario</p>
          <p className="metric-cell-value">{avgQuiz !== null ? `${avgQuiz}%` : "—"}</p>
          <p className="metric-cell-note">{quizHistory.length} intento(s)</p>
        </div>
        <div className="metric-cell">
          <p className="metric-cell-label">Mejor resultado</p>
          <p className="metric-cell-value">{bestQuiz !== null ? `${bestQuiz}%` : "—"}</p>
          <p className="metric-cell-note">Referencia: ≥80%</p>
        </div>
      </div>

      <div className="two-col">
        <section>
          <p className="editorial-meta" style={{ marginBottom: 12 }}>
            Madurez ponderada por dominio (%)
          </p>
          <div style={{ width: "100%", height: 260 }}>
            <ResponsiveContainer>
              <BarChart
                data={domainChartData}
                layout="vertical"
                margin={{ left: 8, right: 16, top: 4, bottom: 4 }}
              >
                <CartesianGrid stroke="#cbc4b6" strokeDasharray="2 4" horizontal={false} />
                <XAxis type="number" domain={[0, 100]} tick={{ fill: "#5c6370", fontSize: 11 }} />
                <YAxis type="category" dataKey="name" width={135} tick={{ fill: "#12151a", fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    background: "#fbfaf7",
                    border: "1px solid #12151a",
                    borderRadius: 0,
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="pct" name="Cumplimiento (%)" fill="#8a1c24" radius={[0, 0, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section>
          <p className="editorial-meta" style={{ marginBottom: 12 }}>
            Ventanas de adecuación sectorial (años)
          </p>
          <div style={{ width: "100%", height: 260 }}>
            <ResponsiveContainer>
              <BarChart data={SECTOR_TIMELINE} margin={{ left: 0, right: 12, top: 4, bottom: 26 }}>
                <CartesianGrid stroke="#cbc4b6" strokeDasharray="2 4" vertical={false} />
                <XAxis
                  dataKey="sector"
                  tick={{ fill: "#12151a", fontSize: 11 }}
                  interval={0}
                  angle={-14}
                  textAnchor="end"
                />
                <YAxis domain={[0, 4]} ticks={[0, 1, 2, 3, 4]} tick={{ fill: "#5c6370", fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    background: "#fbfaf7",
                    border: "1px solid #12151a",
                    borderRadius: 0,
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="years" name="Plazo (años)" fill="#12151a" radius={[0, 0, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      <section>
        <div className="editorial-heading-row">
          <h3 className="editorial-h2">Evolución de cuestionarios</h3>
          <p className="editorial-meta">{quizHistory.length} registro(s)</p>
        </div>

        {quizHistory.length === 0 ? (
          <p style={{ margin: 0, fontSize: "0.92rem", color: "var(--ink-soft)" }}>
            Aún no hay evaluaciones registradas. Completa el <strong>Cuestionario</strong> para
            visualizar tu curva de aprendizaje.
          </p>
        ) : (
          <div style={{ display: "grid", gap: 24 }}>
            <div style={{ width: "100%", height: 220 }}>
              <ResponsiveContainer>
                <LineChart
                  data={quizHistory.map((q, i) => ({ attempt: `#${i + 1}`, pct: q.percentage }))}
                  margin={{ left: 0, right: 18, top: 8, bottom: 8 }}
                >
                  <CartesianGrid stroke="#cbc4b6" strokeDasharray="2 4" vertical={false} />
                  <XAxis dataKey="attempt" tick={{ fill: "#12151a", fontSize: 11 }} />
                  <YAxis domain={[0, 100]} tick={{ fill: "#5c6370", fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{
                      background: "#fbfaf7",
                      border: "1px solid #12151a",
                      borderRadius: 0,
                      fontSize: 12,
                    }}
                  />
                  <Line
                    type="linear"
                    dataKey="pct"
                    name="Puntaje (%)"
                    stroke="#8a1c24"
                    strokeWidth={2}
                    dot={{ r: 4, fill: "#8a1c24", strokeWidth: 0 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="legal-table-wrap">
              <table className="legal-table">
                <thead>
                  <tr>
                    <th>Fecha</th>
                    <th>Aciertos</th>
                    <th>Resultado</th>
                  </tr>
                </thead>
                <tbody>
                  {[...quizHistory].reverse().map((attempt) => (
                    <tr key={attempt.id}>
                      <td style={{ fontFamily: "var(--font-mono)", fontSize: "0.82rem" }}>
                        {new Date(attempt.dateIso).toLocaleString("es-PE")}
                      </td>
                      <td>
                        {attempt.score} / {attempt.total}
                      </td>
                      <td
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontWeight: 600,
                          color: attempt.percentage >= 80 ? "var(--forest)" : "var(--crimson)",
                        }}
                      >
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
