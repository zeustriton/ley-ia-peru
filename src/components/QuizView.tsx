import { useState } from "react";
import { QUIZ_QUESTIONS } from "../data/leyIaData";

interface QuizViewProps {
  onCompleteQuiz: (score: number, total: number) => void;
}

const LETTERS = ["A", "B", "C", "D"] as const;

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
    const verdict =
      pct >= 80 ? "Dominio sólido" : pct >= 60 ? "Buen avance" : "Conviene repasar la guía";
    return (
      <section className="quiz-wrap">
        <p className="kicker">Resultado registrado</p>
        <p className="quiz-number">{pct}%</p>
        <h2 className="editorial-h2" style={{ marginBottom: 10 }}>
          {score} de {QUIZ_QUESTIONS.length} respuestas correctas — {verdict}
        </h2>
        <p style={{ color: "var(--ink-soft)", margin: "0 0 26px" }}>
          Este intento ya se incorporó al gráfico histórico de tu Tablero.
        </p>
        <button type="button" className="btn-editorial" onClick={handleRestart}>
          Repetir cuestionario
        </button>
      </section>
    );
  }

  if (!current) return null;

  return (
    <section className="quiz-wrap">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          marginBottom: 10,
        }}
      >
        <div>
          <p className="kicker" style={{ marginBottom: 4 }}>
            Evaluación de conocimiento
          </p>
          <p className="quiz-number">
            {String(index + 1).padStart(2, "0")}
            <span style={{ fontSize: "1.4rem", color: "var(--ink-muted)" }}>
              {" "}
              / {String(QUIZ_QUESTIONS.length).padStart(2, "0")}
            </span>
          </p>
        </div>
        <span className="editorial-meta">Aciertos: {score}</span>
      </div>

      <div className="rule-progress" style={{ marginBottom: 28 }}>
        <div
          className="rule-progress-fill"
          style={{
            width: `${Math.round(((index + (selected !== null ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100)}%`,
          }}
        />
      </div>

      <h2
        style={{
          fontFamily: "var(--font-serif)",
          fontSize: "1.55rem",
          fontWeight: 600,
          lineHeight: 1.28,
          margin: "0 0 22px",
        }}
      >
        {current.question}
      </h2>

      <div>
        {current.options.map((opt, idx) => {
          let cls = "quiz-choice";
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
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.78rem",
                  fontWeight: 600,
                  color: "var(--ink-muted)",
                  minWidth: 18,
                }}
              >
                {LETTERS[idx] ?? idx + 1}.
              </span>
              <span>{opt}</span>
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div className="quiz-note">
          <p style={{ margin: "0 0 6px", fontWeight: 700 }}>
            {selected === current.correctIndex ? "Respuesta correcta." : "Revisa este fundamento:"}
          </p>
          <p style={{ margin: "0 0 8px", color: "var(--ink-soft)" }}>{current.explanation}</p>
          <p className="editorial-meta" style={{ marginBottom: 16 }}>
            Referencia: {current.reference}
          </p>
          <button type="button" className="btn-editorial" onClick={handleNext}>
            {index + 1 >= QUIZ_QUESTIONS.length ? "Ver resultado final" : "Siguiente pregunta →"}
          </button>
        </div>
      )}
    </section>
  );
}
