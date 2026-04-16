"use client";

import { useState, useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import Spinner from "@/components/Spinner";
import { styles, BRAND, StepDot, Step, ApiResponse } from "@/styles/login";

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
        setError("Email not found.");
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
