import { lazy, Suspense, useEffect, useState } from "react";
import { AssessmentView } from "./components/AssessmentView";
import { ExplorerView } from "./components/ExplorerView";
import { OverviewView } from "./components/OverviewView";
import { QuizView } from "./components/QuizView";
import { computeReadiness } from "./lib/metrics";
import { type AppState, DEFAULT_STATE, loadAppState, saveAppState } from "./lib/storage";

const DashboardView = lazy(() =>
  import("./components/DashboardView").then((m) => ({ default: m.DashboardView })),
);

type TabId = "overview" | "explorer" | "assessment" | "quiz" | "dashboard";

export function App() {
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [state, setState] = useState<AppState>(() => loadAppState());

  useEffect(() => {
    saveAppState(state);
  }, [state]);

  const readiness = computeReadiness(state.checkedControls);

  function toggleControl(id: string) {
    setState((prev) => {
      const exists = prev.checkedControls.includes(id);
      return {
        ...prev,
        checkedControls: exists
          ? prev.checkedControls.filter((item) => item !== id)
          : [...prev.checkedControls, id],
      };
    });
  }

  function resetAssessment() {
    setState((prev) => ({ ...prev, checkedControls: [] }));
  }

  function recordQuiz(score: number, total: number) {
    const percentage = Math.round((score / total) * 100);
    setState((prev) => ({
      ...prev,
      quizHistory: [
        ...prev.quizHistory,
        {
          id: `${Date.now()}`,
          dateIso: new Date().toISOString(),
          score,
          total,
          percentage,
        },
      ],
    }));
  }

  const navItems: { id: TabId; label: string }[] = [
    { id: "overview", label: "Portada" },
    { id: "explorer", label: "Guía y Riesgos" },
    { id: "assessment", label: "Autoevaluación" },
    { id: "quiz", label: "Cuestionario" },
    { id: "dashboard", label: "Tablero" },
  ];

  return (
    <div className="app-shell">
      <div className="edition-strip">
        <div className="edition-strip-inner">
          <span>República del Perú · Marco Regulatorio de Inteligencia Artificial</span>
          <span>Ley N.° 31814 · D.S. N.° 115-2025-PCM</span>
        </div>
      </div>

      <header className="masthead">
        <div className="masthead-inner">
          <div className="masthead-top">
            <h1 className="masthead-title">
              Observatorio <em>Ley IA Perú</em>
            </h1>
            <span className="masthead-deck">Edición de consulta · 6 títulos · 36 artículos</span>
          </div>
          <nav className="section-nav" aria-label="Secciones principales">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`nav-link${activeTab === item.id ? " active" : ""}`}
                onClick={() => setActiveTab(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="main-content">
        {activeTab === "overview" && (
          <OverviewView
            onNavigate={setActiveTab}
            readinessPct={readiness.percentage}
            quizCount={state.quizHistory.length}
          />
        )}
        {activeTab === "explorer" && <ExplorerView />}
        {activeTab === "assessment" && (
          <AssessmentView
            checkedControls={state.checkedControls}
            onToggleControl={toggleControl}
            onReset={resetAssessment}
          />
        )}
        {activeTab === "quiz" && <QuizView onCompleteQuiz={recordQuiz} />}
        {activeTab === "dashboard" && (
          <Suspense
            fallback={
              <p className="editorial-meta" style={{ padding: "24px 0" }}>
                Cargando tablero…
              </p>
            }
          >
            <DashboardView
              checkedControls={state.checkedControls}
              quizHistory={state.quizHistory}
            />
          </Suspense>
        )}
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <span>Observatorio Ley IA Perú — Material educativo de referencia. No constituye asesoría legal.</span>
          <span>
            Fuentes oficiales: Ley N.° 31814 y D.S. N.° 115-2025-PCM ·{" "}
            <button
              type="button"
              onClick={() => setState(DEFAULT_STATE)}
              style={{
                border: 0,
                background: "transparent",
                color: "var(--crimson)",
                cursor: "pointer",
                padding: 0,
                fontSize: "inherit",
                textDecoration: "underline",
              }}
            >
              Restablecer datos locales
            </button>
          </span>
        </div>
      </footer>
    </div>
  );
}
