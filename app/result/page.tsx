"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Spinner from "@/components/Spinner";
import styles from "../../styles/Result.module.css";

export default function Result() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [animate, setAnimate] = useState(false);

  const [data, setData] = useState<{
    name: string;
    score: number;
  } | null>(null);

  // ===============================
  // AUTH + FETCH RESULT
  // ===============================
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "{}") as {
      email?: string;
    };

    if (!user.email) {
      router.replace("/");
      return;
    }

    const fetchResult = async () => {
      try {
        const res = await fetch("/api/get-result", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: user.email }),
        });

        const result = (await res.json()) as {
          success: boolean;
          name: string;
          score: number;
        };

        if (!res.ok || !result.success) {
          router.replace("/survey");
          return;
        }

        setData({ name: result.name, score: result.score });
        setTimeout(() => setAnimate(true), 100);
      } catch (err) {
        console.error(err);
        router.replace("/survey");
      } finally {
        setLoading(false);
        setCheckingAuth(false);
      }
    };

    void fetchResult();
  }, [router]);

  // ===============================
  // GLOBAL LOADING GUARD
  // ===============================
  if (checkingAuth || loading) return <Spinner />;
  if (!data) return null;

  const passed = data.score >= 3;
  const percentage = Math.round((data.score / 6) * 100);

  // SVG circle progress
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (percentage / 100) * circumference;

  return (
    <div className={styles.page}>
      {/* Decorative background blobs */}
      <div className={styles.blobTopLeft} />
      <div className={styles.blobBottomRight} />

      <div className={`${styles.card} ${animate ? styles.cardVisible : ""}`}>
        {/* Header Banner */}
        <div className={styles.header}>
          <div className={styles.headerPattern} aria-hidden="true" />
          <div className={styles.logoMark}>
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <path
                d="M14 2L17.5 10.5H26L19.5 15.5L22 24L14 19L6 24L8.5 15.5L2 10.5H10.5L14 2Z"
                fill="#ffc200"
              />
            </svg>
          </div>
          <p className={styles.headerEyebrow}>Quiz Assessment</p>
          <h1 className={styles.headerTitle}>Your Results</h1>
        </div>

        {/* Body */}
        <div className={styles.body}>
          {/* Score Ring */}
          <div className={styles.scoreSection}>
            <div className={styles.scoreRingWrap}>
              <svg
                width="140"
                height="140"
                viewBox="0 0 140 140"
                className={styles.scoreRingSvg}
              >
                {/* Track */}
                <circle
                  cx="70"
                  cy="70"
                  r={radius}
                  fill="none"
                  stroke="#e8f5ee"
                  strokeWidth="12"
                />
                {/* Progress */}
                <circle
                  cx="70"
                  cy="70"
                  r={radius}
                  fill="none"
                  stroke={passed ? "#ffc200" : "#1f773a"}
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={animate ? dashOffset : circumference}
                  transform="rotate(-90 70 70)"
                  className={styles.progressArc}
                />
              </svg>
              <div className={styles.scoreCenter}>
                <span className={styles.scoreNum}>{data.score}</span>
                {/* <span className={styles.scoreDenom}>/&nbsp;6</span> */}
              </div>
            </div>

            <p className={styles.percentLabel}>{percentage}% Score</p>
          </div>

          {/* Divider */}
          <div className={styles.divider}>
            <span className={styles.dividerDot} />
            <span className={styles.dividerLine} />
            <span className={styles.dividerDot} />
          </div>

          {/* Name + Status */}
          <div className={styles.infoSection}>
            <p className={styles.greetLabel}>Submitted by</p>
            <p className={styles.nameText}>{data.name}</p>

            {passed ? (
              <div className={styles.badgePassed}>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M9 1L11.12 6.26L17 6.9L12.79 10.78L14.06 16.6L9 13.44L3.94 16.6L5.21 10.78L1 6.9L6.88 6.26L9 1Z"
                    fill="#1f773a"
                  />
                </svg>
                🎓&nbsp;Passed — Eligible for Certificate
              </div>
            ) : (
              <div className={styles.badgeFailed}>
                Keep going — you&apos;re almost there!
              </div>
            )}
          </div>

          {/* Score Breakdown Bar */}
          <div className={styles.breakdownWrap}>
            <div className={styles.breakdownTrack}>
              <div
                className={styles.breakdownFill}
                style={{ width: animate ? `${percentage}%` : "0%" }}
              />
            </div>
            <div className={styles.breakdownLabels}>
              <span>0</span>
              <span>3</span>
              <span>6</span>
            </div>
          </div>

          {/* CTA */}
          <div className={styles.actions}>
            {passed && (
              <button
                type="button"
                className={styles.btnPrimary}
                onClick={() => router.push("/certificate")}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M10 2v10m0 0l-3-3m3 3l3-3M4 14v2a1 1 0 001 1h10a1 1 0 001-1v-2"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Download Certificate
              </button>
            )}
          </div>
        </div>

        {/* Footer strip */}
        <div className={styles.footer}>
          <span className={styles.footerText}>
            Assessment completed successfully
          </span>
        </div>
      </div>
    </div>
  );
}
