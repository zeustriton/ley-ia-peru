import { useEffect, useState } from "react";
import { BarChart3, BookOpen, CheckSquare, GraduationCap, Landmark } from "lucide-react";
import { AssessmentView } from "./components/AssessmentView";
import { DashboardView } from "./components/DashboardView";
import { ExplorerView } from "./components/ExplorerView";
import { OverviewView } from "./components/OverviewView";
import { QuizView } from "./components/QuizView";
import { computeReadiness } from "./lib/metrics";
import { type AppState, DEFAULT_STATE, loadAppState, saveAppState } from "./lib/storage";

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

  const navItems: { id: TabId; label: string; icon: typeof Landmark }[] = [
    { id: "overview", label: "Resumen", icon: Landmark },
    { id: "explorer", label: "Guía y Riesgos", icon: BookOpen },
    { id: "assessment", label: "Autoevaluación", icon: CheckSquare },
    { id: "quiz", label: "Cuestionario", icon: GraduationCap },
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
  ];

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true" />
            <h1 className="brand-title">Observatorio Ley IA Perú</h1>
            <span className="brand-ref">Ley 31814 · D.S. 115-2025-PCM</span>
          </div>
          <nav className="nav-tabs" aria-label="Navegación principal">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`nav-tab${activeTab === item.id ? " active" : ""}`}
                  onClick={() => setActiveTab(item.id)}
                >
                  <Icon size={15} /> {item.label}
                </button>
              );
            })}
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
          <DashboardView
            checkedControls={state.checkedControls}
            quizHistory={state.quizHistory}
          />
        )}
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <span>Observatorio Ley IA Perú — Material educativo y de referencia (no constituye asesoría legal).</span>
          <span>
            Fuentes: Ley N.° 31814 y D.S. N.° 115-2025-PCM ·{" "}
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
