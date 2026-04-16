"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import "../../styles/quiz.css";

// ─── Types ────────────────────────────────────────────────────────────────────
interface Question {
  q: string;
  options: string[];
}

interface UserData {
  email?: string;
  name?: string;
}

interface ApiResultResponse {
  success?: boolean;
}

interface ApiQuizResponse {
  success?: boolean;
  score?: number;
  error?: string;
}

// ─── Constants ────────────────────────────────────────────────────────────────
const QUESTIONS: Question[] = [
  {
    q: "Which combination best explains why palm oil variability has increased in recent years?",
    options: [
      "A. Improved refining efficiency and lower demand",
      "B. Higher antioxidant use and better storage",
      "C. Replant lag, biodiesel mandates, climate shocks, and cost pressur",
      "D. Reduced use of vegetable oils in feed",
    ],
  },
  {
    q: "Which of the following parameters is considered an energy-diluting factor in fats and oils?",
    options: [
      "A. Unsaturated to saturated fatty acid ratio",
      "B. Free fatty acid (FFA) level",
      "C. Moisture, impurities, and unsaponifiables (MIU)",
      "D. Apparent metabolizable energy (AME)",
    ],
  },
  {
    q: "Based on the nutrient digestion and absorption slides, what is the main bottleneck after enzymes release nutrients?",
    options: [
      "A. Feed processing temperature",
      "B. Microbial fermentation",
      "C. Absorption capacity at the intestinal wall",
      "D. Availability of bile salts",
    ],
  },
  {
    q: "Bio-emulsifiers mainly improve performance by increasing feed intake.",
    options: ["True", "False"],
  },
  {
    q: "Free fatty acids (FFA) act only as a nutritional energy source and do not influence oxidation.",
    options: ["True", "False"],
  },
  {
    q: "Nutrigenomics refers to the study of how nutrients influence gene expression related to nutrient absorption and gut function.",
    options: ["True", "False"],
  },
];

// ─── Inline Spinner ───────────────────────────────────────────────────────────
function Spinner() {
  return (
    <div className="quiz-spinner-wrap">
      <div className="quiz-spinner-ring" />
      <span className="quiz-spinner-label">Verifying access…</span>
    </div>
  );
}

// ─── Option Chip ──────────────────────────────────────────────────────────────
interface OptionProps {
  label: string;
  questionIndex: number;
  selected: boolean;
  onChange: () => void;
}

function Option({ label, questionIndex, selected, onChange }: OptionProps) {
  return (
    <label
      className={`quiz-option${selected ? " quiz-option--selected" : ""}`}
      htmlFor={`q${questionIndex}-${label}`}
    >
      <input
        type="radio"
        id={`q${questionIndex}-${label}`}
        name={`q${questionIndex}`}
        className="quiz-option__radio"
        onChange={onChange}
        checked={selected}
      />
      <span className="quiz-option__dot">
        {selected && <span className="quiz-option__dot-fill" />}
      </span>
      <span className="quiz-option__label">{label}</span>
    </label>
  );
}

// ─── Quiz Card ────────────────────────────────────────────────────────────────
interface QuizCardProps {
  question: Question;
  index: number;
  answer: string;
  onAnswer: (value: string) => void;
}

function QuizCard({ question, index, answer, onAnswer }: QuizCardProps) {
  const answered = Boolean(answer);
  return (
    <div
      className={`quiz-card${answered ? " quiz-card--answered" : ""}`}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="quiz-card__top">
        <span className="quiz-card__num">{index + 1}</span>
        <p className="quiz-card__question">{question.q}</p>
        {answered && (
          <span className="quiz-card__check" aria-label="Answered">
            ✓
          </span>
        )}
      </div>
      <div className="quiz-card__options">
        {question.options.map((opt) => (
          <Option
            key={opt}
            label={opt}
            questionIndex={index}
            selected={answer === opt}
            onChange={() => onAnswer(opt)}
          />
        ))}
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function Quiz() {
  const [answers, setAnswers] = useState<string[]>(
    Array(QUESTIONS.length).fill(""),
  );
  const [submitting, setSubmitting] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const submitRef = useRef<HTMLButtonElement>(null);
  const router = useRouter();

  const answered = answers.filter(Boolean).length;
  const total = QUESTIONS.length;
  const progressPct = Math.round((answered / total) * 100);
  const allDone = answered === total;

  // ── Access control ──────────────────────────────────────────────────────────
  useEffect(() => {
    const raw = localStorage.getItem("user");
    const user: UserData = raw ? (JSON.parse(raw) as UserData) : {};

    if (!user.email) {
      router.replace("/");
      return;
    }

    const checkAccess = async () => {
      try {
        // 1️⃣ Check if already finished quiz
        const resultRes = await fetch("/api/get-result", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: user.email }),
        });

        const resultData = await resultRes.json();

        if (resultRes.ok && resultData.success) {
          router.replace("/result");
          return;
        }

        // 2️⃣ ✅ Check survey in DB (IMPORTANT FIX)
        const surveyRes = await fetch("/api/check-survey", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: user.email }),
        });

        const surveyData = await surveyRes.json();

        if (!surveyRes.ok || !surveyData.completed) {
          router.replace("/survey");
          return;
        }

        // ✅ allow quiz
        setCheckingAuth(false);
      } catch (err) {
        console.error(err);
        router.replace("/");
      }
    };

    void checkAccess();
  }, [router]);

  // ── Block back button ───────────────────────────────────────────────────────
  useEffect(() => {
    window.history.pushState(null, "", window.location.href);
    const onBack = () =>
      window.history.pushState(null, "", window.location.href);
    window.addEventListener("popstate", onBack);
    return () => window.removeEventListener("popstate", onBack);
  }, []);

  // ── Submit ──────────────────────────────────────────────────────────────────
  const submit = async () => {
    if (submitting) return;
    const raw = localStorage.getItem("user");
    const user: UserData = raw ? (JSON.parse(raw) as UserData) : {};

    if (!user.email) {
      router.replace("/");
      return;
    }
    if (!allDone) {
      alert("Please answer all questions before submitting.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/submit-quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers, email: user.email, name: user.name }),
      });
      const data = (await res.json()) as ApiQuizResponse;

      if (!res.ok || !data.success) {
        alert(data.error ?? "Quiz not accepted");
        return;
      }

      sessionStorage.setItem("quiz_completed", "true");
      router.replace(`/result?score=${data.score}`);
    } catch (err) {
      console.error(err);
      alert("Submission failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (checkingAuth) return <Spinner />;

  return (
    <>
      <style>{`
        
      `}</style>

      <div className="quiz-page">
        <div className="quiz-wrap">
          {/* ── Header ── */}
          <div className="quiz-header-card">
            <div className="quiz-header">
              <div className="quiz-header__badge">
                <span className="quiz-header__badge-dot" />
                Knowledge Assessment
              </div>
              <h1 className="quiz-header__title">
                Module <em>Quiz</em>
              </h1>
              <p className="quiz-header__sub">
                Answer all {total} questions carefully — you may only submit
                once.
              </p>
            </div>

            {/* Progress bar */}
            <div className="quiz-progress">
              <div className="quiz-progress__meta">
                <span className="quiz-progress__label">
                  {answered} of {total} answered
                </span>
                <span
                  className={`quiz-progress__pct${allDone ? " quiz-progress__pct--done" : ""}`}
                >
                  {progressPct}%
                </span>
              </div>
              <div className="quiz-progress__track">
                <div
                  className="quiz-progress__fill"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            {/* Per-question step indicators */}
            <div className="quiz-steps">
              {QUESTIONS.map((_, i) => (
                <div
                  key={i}
                  className={`quiz-step${
                    answers[i]
                      ? allDone
                        ? " quiz-step--all"
                        : " quiz-step--done"
                      : ""
                  }`}
                />
              ))}
            </div>
          </div>

          {/* ── Question cards ── */}
          {QUESTIONS.map((q, i) => (
            <QuizCard
              key={i}
              question={q}
              index={i}
              answer={answers[i] ?? ""}
              onAnswer={(val) => {
                const copy = [...answers];
                copy[i] = val;
                setAnswers(copy);
              }}
            />
          ))}

          {/* ── Submit ── */}
          <div className="quiz-submit-wrap">
            <button
              ref={submitRef}
              onClick={() => void submit()}
              disabled={submitting || !allDone}
              className={`quiz-btn ${
                submitting
                  ? "quiz-btn--submitting"
                  : allDone
                    ? "quiz-btn--ready"
                    : "quiz-btn--locked"
              }`}
            >
              {submitting ? (
                <>
                  <span className="quiz-btn-spinner" />
                  Submitting…
                </>
              ) : allDone ? (
                <>
                  Submit Quiz
                  <svg
                    className="quiz-btn-arrow"
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                  >
                    <path
                      d="M3.75 9h10.5M9.75 4.5l4.5 4.5-4.5 4.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </>
              ) : (
                `Answer ${total - answered} more question${
                  total - answered !== 1 ? "s" : ""
                } to continue`
              )}
            </button>
            <p className="quiz-submit-hint">
              All answers are final once submitted.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
