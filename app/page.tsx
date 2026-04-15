"use client";

import { useState, useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import Spinner from "@/components/Spinner";

type Step = "email" | "name";

interface ApiResponse {
  valid?: boolean;
  details?: string;
}

const BRAND = {
  green: "#1f773a",
  greenDark: "#165c2c",
  greenLight: "#e8f5ec",
  greenBorder: "rgba(31,119,58,0.2)",
  yellow: "#ffc200",
  yellowDark: "#e6ac00",
} as const;

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "2rem 1rem",
    backgroundColor: "#f4f6f4",
    fontFamily: "'Segoe UI', system-ui, sans-serif",
  } satisfies React.CSSProperties,

  card: {
    backgroundColor: "#fff",
    borderRadius: "16px",
    border: "0.5px solid #e2e8e2",
    width: "100%",
    maxWidth: "420px",
    overflow: "hidden",
    boxShadow: "0 4px 24px rgba(31,119,58,0.08)",
  } satisfies React.CSSProperties,

  cardHeader: {
    background: BRAND.green,
    padding: "1.5rem 1.75rem 1.25rem",
    display: "flex",
    alignItems: "center",
    gap: "12px",
  } satisfies React.CSSProperties,

  logoMark: {
    width: "36px",
    height: "36px",
    background: BRAND.yellow,
    borderRadius: "8px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  } satisfies React.CSSProperties,

  headerTitle: {
    fontSize: "16px",
    fontWeight: 500,
    color: "#fff",
    lineHeight: 1.3,
    margin: 0,
  } satisfies React.CSSProperties,

  headerSub: {
    fontSize: "12px",
    color: "rgba(255,255,255,0.7)",
    marginTop: "2px",
    marginBottom: 0,
  } satisfies React.CSSProperties,

  cardBody: {
    padding: "1.5rem 1.75rem",
  } satisfies React.CSSProperties,

  stepIndicator: {
    display: "flex",
    alignItems: "center",
    marginBottom: "6px",
  } satisfies React.CSSProperties,

  stepLine: (done: boolean): React.CSSProperties => ({
    flex: 1,
    height: "2px",
    background: done ? BRAND.green : "#e2e8e2",
    transition: "background 0.3s",
  }),

  stepLabel: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "1.5rem",
    fontSize: "11px",
  } satisfies React.CSSProperties,

  formGroup: {
    marginBottom: "1rem",
  } satisfies React.CSSProperties,

  label: {
    display: "block",
    fontSize: "13px",
    fontWeight: 500,
    color: "#4a5568",
    marginBottom: "6px",
  } satisfies React.CSSProperties,

  input: {
    width: "100%",
    height: "40px",
    border: "1px solid #d1d9d1",
    borderRadius: "8px",
    padding: "0 12px",
    fontSize: "14px",
    color: "#1a1a1a",
    backgroundColor: "#fff",
    outline: "none",
    boxSizing: "border-box",
  } satisfies React.CSSProperties,

  highlightBar: {
    height: "3px",
    background: BRAND.yellow,
    borderRadius: "2px",
    margin: "1rem 0",
  } satisfies React.CSSProperties,

  btnPrimary: {
    width: "100%",
    height: "42px",
    background: BRAND.green,
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: 500,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    transition: "background 0.15s",
    marginTop: "1rem",
  } satisfies React.CSSProperties,

  btnPrimaryDisabled: {
    opacity: 0.6,
    cursor: "not-allowed",
  } satisfies React.CSSProperties,

  btnSecondary: {
    background: "none",
    border: "none",
    fontSize: "12px",
    color: BRAND.green,
    cursor: "pointer",
    marginTop: "10px",
    width: "100%",
    textAlign: "center" as const,
    padding: "4px 0",
    textDecoration: "underline",
  } satisfies React.CSSProperties,

  verifiedBadge: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    background: BRAND.greenLight,
    border: `1px solid ${BRAND.greenBorder}`,
    borderRadius: "8px",
    padding: "8px 12px",
    marginBottom: "1rem",
  } satisfies React.CSSProperties,

  checkCircle: {
    width: "18px",
    height: "18px",
    background: BRAND.green,
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  } satisfies React.CSSProperties,

  verifiedEmail: {
    fontSize: "13px",
    color: BRAND.greenDark,
    fontWeight: 500,
    margin: 0,
  } satisfies React.CSSProperties,

  verifiedSub: {
    fontSize: "11px",
    color: BRAND.green,
    margin: 0,
  } satisfies React.CSSProperties,

  divider: {
    height: "1px",
    background: "#e2e8e2",
    margin: "1rem 0",
  } satisfies React.CSSProperties,

  footerNote: {
    fontSize: "11px",
    color: "#9aa59a",
    textAlign: "center" as const,
    lineHeight: 1.5,
    margin: 0,
  } satisfies React.CSSProperties,

  errorText: {
    fontSize: "12px",
    color: "#c0392b",
    marginTop: "4px",
  } satisfies React.CSSProperties,
};

interface StepDotProps {
  state: "active" | "done" | "idle";
  label: string | React.ReactNode;
}

function StepDot({ state, label }: StepDotProps) {
  const dotStyle: React.CSSProperties = {
    width: "28px",
    height: "28px",
    borderRadius: "50%",
    border: `2px solid ${state === "idle" ? "#e2e8e2" : BRAND.green}`,
    background:
      state === "active"
        ? BRAND.green
        : state === "done"
          ? BRAND.greenLight
          : "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "11px",
    fontWeight: 500,
    color:
      state === "active" ? "#fff" : state === "done" ? BRAND.green : "#9aa59a",
    flexShrink: 0,
    transition: "all 0.2s",
  };

  return <div style={dotStyle}>{label}</div>;
}

export default function Page() {
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true); // 👈 IMPORTANT
  const [error, setError] = useState("");

  const router = useRouter();

  // ======================
  // AUTH CHECK ON LOAD
  // ======================
  useEffect(() => {
    const raw = localStorage.getItem("user");
    const user = raw ? JSON.parse(raw) : {};

    if (!user.email) {
      setCheckingAuth(false);
      return;
    }

    const checkFlow = async () => {
      try {
        // 1. check quiz
        const quizRes = await fetch("/api/get-result", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: user.email }),
        });
        const quizData = await quizRes.json();

        if (quizData.success) {
          router.replace("/result");
          return;
        }

        // 2. check survey
        const surveyRes = await fetch("/api/check-survey", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: user.email }),
        });
        const surveyData = await surveyRes.json();

        if (surveyData.exists) {
          router.replace("/quiz");
          return;
        }

        // ✅ allow user to stay on login page
        setCheckingAuth(false);
      } catch (err) {
        console.error(err);
        setCheckingAuth(false);
      }
    };

    checkFlow();
  }, [router]);

  // ======================
  // VERIFY EMAIL
  // ======================
  const verifyEmail = useCallback(async () => {
    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/verify-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data: ApiResponse = await res.json();

      if (!res.ok) {
        setError(data.details ?? "Server error. Please try again.");
        return;
      }

      if (!data.valid) {
        setError("Email not found in our database.");
        return;
      }

      setStep("name");
    } catch {
      setError("Network error. Please check your connection.");
    } finally {
      setLoading(false);
    }
  }, [email]);

  // ======================
  // SUBMIT USER
  // ======================
  const submitUser = useCallback(async () => {
    if (!name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/create-user", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name }),
      });

      const data: ApiResponse = await res.json();

      if (!res.ok) {
        setError(data.details ?? "Failed to save user. Please try again.");
        return;
      }

      localStorage.setItem("user", JSON.stringify({ email, name }));

      router.push("/survey");
    } catch {
      setError("Network error. Please check your connection.");
    } finally {
      setLoading(false);
    }
  }, [email, name, router]);

  const goBack = useCallback(() => {
    setStep("email");
    setError("");
  }, []);

  const isEmailStep = step === "email";

  // ======================
  // UI BLOCKS
  // ======================

  if (checkingAuth) {
    return <Spinner />;
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        {/* Header */}
        <div style={styles.cardHeader}>
          <div style={styles.logoMark}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M4 10h12M10 4l6 6-6 6"
                stroke={BRAND.green}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div>
            <p style={styles.headerTitle}>
              {isEmailStep ? "Verify your email" : "Enter your name"}
            </p>
            <p style={styles.headerSub}>
              {isEmailStep
                ? "Step 1 of 2 — identity check"
                : "Step 2 of 2 — almost done"}
            </p>
          </div>
        </div>

        {/* Body */}
        <div style={styles.cardBody}>
          {/* Step indicator */}
          <div style={styles.stepIndicator}>
            <StepDot
              state={isEmailStep ? "active" : "done"}
              label={isEmailStep ? "1" : "✓"}
            />
            <div style={styles.stepLine(!isEmailStep)} />
            <StepDot state={isEmailStep ? "idle" : "active"} label="2" />
          </div>
          <div style={styles.stepLabel}>
            <span
              style={{
                color: isEmailStep ? BRAND.green : "#9aa59a",
                fontWeight: isEmailStep ? 500 : 400,
              }}
            >
              Email
            </span>
            <span
              style={{
                color: !isEmailStep ? BRAND.green : "#9aa59a",
                fontWeight: !isEmailStep ? 500 : 400,
              }}
            >
              Your name
            </span>
          </div>

          {/* Step 1: Email */}
          {isEmailStep && (
            <>
              <div style={styles.formGroup}>
                <label htmlFor="email-input" style={styles.label}>
                  Email address
                </label>
                <input
                  id="email-input"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError("");
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") void verifyEmail();
                  }}
                  style={styles.input}
                  autoComplete="email"
                  disabled={loading}
                />
                {error && <p style={styles.errorText}>{error}</p>}
              </div>
              <div style={styles.highlightBar} />
              <button
                onClick={() => void verifyEmail()}
                disabled={loading}
                style={{
                  ...styles.btnPrimary,
                  ...(loading ? styles.btnPrimaryDisabled : {}),
                }}
                type="button"
              >
                {loading ? "Verifying…" : "Verify email →"}
              </button>
              <div style={styles.divider} />
              <p style={styles.footerNote}>
                We&apos;ll check if your email is registered before proceeding.
              </p>
            </>
          )}

          {/* Step 2: Name */}
          {!isEmailStep && (
            <>
              <div style={styles.verifiedBadge}>
                <div style={styles.checkCircle}>
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path
                      d="M2 5l2.5 2.5L8 3"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div>
                  <p style={styles.verifiedEmail}>{email}</p>
                  <p style={styles.verifiedSub}>Verified</p>
                </div>
              </div>

              <div style={styles.formGroup}>
                <label htmlFor="name-input" style={styles.label}>
                  Full name
                </label>
                <input
                  id="name-input"
                  type="text"
                  placeholder="Jane Dela Cruz"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError("");
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") void submitUser();
                  }}
                  style={styles.input}
                  autoComplete="name"
                  disabled={loading}
                  autoFocus
                  className="uppercase"
                />
                {error && <p style={styles.errorText}>{error}</p>}
              </div>
              <div style={styles.highlightBar} />
              <button
                onClick={() => void submitUser()}
                disabled={loading}
                style={{
                  ...styles.btnPrimary,
                  ...(loading ? styles.btnPrimaryDisabled : {}),
                }}
                type="button"
              >
                {loading ? "Saving…" : "Continue to quiz →"}
              </button>
              <button
                onClick={goBack}
                style={styles.btnSecondary}
                type="button"
                disabled={loading}
              >
                ← Use a different email
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
