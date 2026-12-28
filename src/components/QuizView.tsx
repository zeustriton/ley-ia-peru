import { useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import { QUIZ_QUESTIONS } from "../data/leyIaData";

interface QuizViewProps {
  onCompleteQuiz: (score: number, total: number) => void;
}

export function QuizView({ onCompleteQuiz }: QuizViewProps) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = QUIZ_QUESTIONS[index];

  function handleAnswer(optionIdx: number) {
    if (selected !== null || !current) return;
    setSelected(optionIdx);
    if (optionIdx === current.correctIndex) {
      setScore((prev) => prev + 1);
    }
  }

  function handleNext() {
    if (index + 1 >= QUIZ_QUESTIONS.length) {
      setFinished(true);
      onCompleteQuiz(score, QUIZ_QUESTIONS.length);
      return;
    }
    setIndex((prev) => prev + 1);
    setSelected(null);
  }

  function handleRestart() {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  }

  if (finished) {
    const pct = Math.round((score / QUIZ_QUESTIONS.length) * 100);
    const label = pct >= 80 ? "Dominio sólido" : pct >= 60 ? "Buen avance" : "Conviene repasar la guía";
    return (
      <section className="card" style={{ maxWidth: 680, margin: "0 auto", textAlign: "center" }}>
        <p className="eyebrow">Evaluación completada</p>
        <h2 className="section-title" style={{ fontSize: "2.4rem", marginBottom: 8 }}>{pct}%</h2>
        <p style={{ fontSize: "1.05rem", color: "var(--ink)", margin: "0 0 6px" }}>
          {score} de {QUIZ_QUESTIONS.length} respuestas correctas — <strong>{label}</strong>
        </p>
        <p className="section-subtitle" style={{ marginBottom: 24 }}>
          El intento ya se registró en tu historial local del Dashboard.
        </p>
        <button type="button" className="btn btn-crimson" onClick={handleRestart}>
          <RotateCcw size={15} /> Volver a intentar
        </button>
      </section>
    );
  }

  if (!current) return null;

  return (
    <section className="card" style={{ maxWidth: 760, margin: "0 auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <span className="eyebrow" style={{ margin: 0 }}>
          Pregunta {index + 1} de {QUIZ_QUESTIONS.length}
        </span>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.76rem", color: "var(--ink-muted)" }}>
          Puntaje actual: {score}
        </span>
      </div>
      <div className="progress-track" style={{ marginBottom: 22 }}>
        <div
          className="progress-fill"
          style={{ width: `${Math.round(((index + (selected !== null ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100)}%` }}
        />
      </div>

      <h2 className="section-title" style={{ fontSize: "1.35rem", marginBottom: 20 }}>
        {current.question}
      </h2>

      <div style={{ display: "grid", gap: 10 }}>
        {current.options.map((opt, idx) => {
          let cls = "quiz-option";
          if (selected !== null) {
            if (idx === current.correctIndex) cls += " correct";
            else if (idx === selected) cls += " wrong";
          }
          return (
            <button
              key={opt}
              type="button"
              className={cls}
              disabled={selected !== null}
              onClick={() => handleAnswer(idx)}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div className="explanation-box">
          <div style={{ fontWeight: 600, marginBottom: 4 }}>
            {selected === current.correctIndex ? "Correcto." : "Revisa este punto:"}
          </div>
          <p style={{ margin: "0 0 6px" }}>{current.explanation}</p>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--ink-muted)" }}>
            Base normativa: {current.reference}
          </span>
          <div style={{ marginTop: 14 }}>
            <button type="button" className="btn btn-primary" onClick={handleNext}>
              {index + 1 >= QUIZ_QUESTIONS.length ? "Ver resultado final" : "Siguiente pregunta"} <ArrowRight size={15} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
