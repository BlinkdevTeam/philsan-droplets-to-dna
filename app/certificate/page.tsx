"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";

// ─── Types ────────────────────────────────────────────────────────────────────

interface StoredUser {
  name?: string;
  email?: string;
}

type DownloadState = "idle" | "generating" | "done" | "error";

// ─── Brand constants ──────────────────────────────────────────────────────────

const BRAND = {
  green: "#1f773a",
  greenDark: "#165c2c",
  greenLight: "#e8f5ec",
  greenBorder: "rgba(31,119,58,0.2)",
  yellow: "#ffc200",
} as const;

// ─── Styles ───────────────────────────────────────────────────────────────────

const s = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#f4f6f4",
    fontFamily: "'Segoe UI', system-ui, sans-serif",
    display: "flex",
    flexDirection: "column" as const,
  } satisfies React.CSSProperties,

  header: {
    background: BRAND.green,
    padding: "1.25rem 1.5rem",
  } satisfies React.CSSProperties,

  headerInner: {
    maxWidth: "640px",
    margin: "0 auto",
    display: "flex",
    alignItems: "center",
    gap: "14px",
  } satisfies React.CSSProperties,

  logoMark: {
    width: "40px",
    height: "40px",
    background: BRAND.yellow,
    borderRadius: "10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  } satisfies React.CSSProperties,

  headerTitle: {
    fontSize: "17px",
    fontWeight: 500,
    color: "#fff",
    margin: 0,
  } satisfies React.CSSProperties,

  headerSub: {
    fontSize: "12px",
    color: "rgba(255,255,255,0.72)",
    margin: "2px 0 0",
  } satisfies React.CSSProperties,

  main: {
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "2rem 1rem",
  } satisfies React.CSSProperties,

  card: {
    background: "#fff",
    borderRadius: "16px",
    border: "0.5px solid #dde8dd",
    boxShadow: "0 4px 24px rgba(31,119,58,0.08)",
    width: "100%",
    maxWidth: "520px",
    overflow: "hidden",
  } satisfies React.CSSProperties,

  cardTop: {
    background: BRAND.greenLight,
    borderBottom: `1px solid ${BRAND.greenBorder}`,
    padding: "20px 24px 16px",
    display: "flex",
    alignItems: "flex-start",
    gap: "14px",
  } satisfies React.CSSProperties,

  iconWrap: {
    width: "44px",
    height: "44px",
    background: BRAND.green,
    borderRadius: "10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    marginTop: "2px",
  } satisfies React.CSSProperties,

  cardTopText: {
    flex: 1,
  } satisfies React.CSSProperties,

  cardTopTitle: {
    fontSize: "17px",
    fontWeight: 500,
    color: BRAND.greenDark,
    margin: "0 0 3px",
  } satisfies React.CSSProperties,

  cardTopSub: {
    fontSize: "13px",
    color: "#5a7a5a",
    margin: 0,
    lineHeight: 1.5,
  } satisfies React.CSSProperties,

  cardBody: {
    padding: "24px",
    display: "flex",
    flexDirection: "column" as const,
    gap: "20px",
  } satisfies React.CSSProperties,

  previewBox: {
    border: `1px solid ${BRAND.greenBorder}`,
    borderLeft: `4px solid ${BRAND.yellow}`,
    borderRadius: "10px",
    padding: "16px 18px",
    background: "#fafcfa",
  } satisfies React.CSSProperties,

  previewLabel: {
    fontSize: "11px",
    fontWeight: 500,
    color: BRAND.green,
    textTransform: "uppercase" as const,
    letterSpacing: "0.06em",
    margin: "0 0 6px",
  } satisfies React.CSSProperties,

  previewName: {
    fontSize: "22px",
    fontWeight: 700,
    color: "#1a1a1a",
    letterSpacing: "0.04em",
    margin: "0 0 4px",
  } satisfies React.CSSProperties,

  previewEmail: {
    fontSize: "13px",
    color: "#7a8a7a",
    margin: 0,
  } satisfies React.CSSProperties,

  infoGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "10px",
  } satisfies React.CSSProperties,

  infoItem: {
    background: "#f4f6f4",
    borderRadius: "8px",
    padding: "10px 12px",
  } satisfies React.CSSProperties,

  infoItemLabel: {
    fontSize: "11px",
    color: "#9aa59a",
    margin: "0 0 2px",
    fontWeight: 500,
  } satisfies React.CSSProperties,

  infoItemValue: {
    fontSize: "13px",
    color: "#2a3a2a",
    fontWeight: 500,
    margin: 0,
  } satisfies React.CSSProperties,

  divider: {
    height: "1px",
    background: "#eaf0ea",
  } satisfies React.CSSProperties,

  statusBox: (state: DownloadState): React.CSSProperties => ({
    borderRadius: "10px",
    padding: "12px 16px",
    fontSize: "13px",
    fontWeight: 500,
    display: "flex",
    alignItems: "center",
    gap: "10px",
    background:
      state === "done"
        ? BRAND.greenLight
        : state === "error"
          ? "#fef2f2"
          : "#fffbea",
    color:
      state === "done"
        ? BRAND.greenDark
        : state === "error"
          ? "#c0392b"
          : "#7a5a00",
    border: `1px solid ${
      state === "done"
        ? BRAND.greenBorder
        : state === "error"
          ? "rgba(192,57,43,0.2)"
          : "rgba(122,90,0,0.2)"
    }`,
  }),

  btnDownload: {
    width: "100%",
    height: "46px",
    background: BRAND.green,
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    fontSize: "15px",
    fontWeight: 500,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    transition: "background 0.15s",
  } satisfies React.CSSProperties,

  btnDownloadDisabled: {
    opacity: 0.65,
    cursor: "not-allowed",
  } satisfies React.CSSProperties,

  btnDone: {
    width: "100%",
    height: "46px",
    background: "transparent",
    color: BRAND.green,
    border: `1.5px solid ${BRAND.green}`,
    borderRadius: "10px",
    fontSize: "14px",
    fontWeight: 500,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    transition: "background 0.15s",
  } satisfies React.CSSProperties,

  spinner: {
    width: "18px",
    height: "18px",
    border: "2px solid rgba(255,255,255,0.3)",
    borderTop: "2px solid #fff",
    borderRadius: "50%",
    animation: "spin 0.8s linear infinite",
    flexShrink: 0,
  } satisfies React.CSSProperties,

  footer: {
    fontSize: "12px",
    color: "#9aa59a",
    textAlign: "center" as const,
    lineHeight: 1.6,
    margin: 0,
  } satisfies React.CSSProperties,
};

// ─── Component ────────────────────────────────────────────────────────────────

export default function CertificatePage() {
  const [user, setUser] = useState<StoredUser | null>(null);
  const [downloadState, setDownloadState] = useState<DownloadState>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const router = useRouter();

  useEffect(() => {
    const raw = localStorage.getItem("user");
    if (!raw) {
      router.replace("/");
      return;
    }
    const parsed = JSON.parse(raw) as StoredUser;
    if (!parsed.email || !parsed.name) {
      router.replace("/");
      return;
    }
    setUser(parsed);
  }, [router]);

  const handleDownload = useCallback(async () => {
    if (!user?.name || !user?.email) return;

    setDownloadState("generating");
    setErrorMsg("");

    try {
      const res = await fetch("/api/generate-certificate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: user.name, email: user.email }),
      });

      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        throw new Error(data.error ?? "Failed to generate certificate");
      }

      // Trigger browser download
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const safeFilename = user.name
        .replace(/[^a-zA-Z0-9 ]/g, "")
        .trim()
        .replace(/\s+/g, "_");
      a.href = url;
      a.download = `Certificate_${safeFilename}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      setDownloadState("done");
    } catch (err) {
      console.error(err);
      setErrorMsg(
        err instanceof Error ? err.message : "Unknown error occurred",
      );
      setDownloadState("error");
    }
  }, [user]);

  if (!user) {
    return (
      <div
        style={{ ...s.page, alignItems: "center", justifyContent: "center" }}
      >
        <div
          style={{
            width: "32px",
            height: "32px",
            border: `3px solid ${BRAND.greenLight}`,
            borderTop: `3px solid ${BRAND.green}`,
            borderRadius: "50%",
            animation: "spin 0.8s linear infinite",
          }}
        />
      </div>
    );
  }

  return (
    <>
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        button:hover:not(:disabled) { opacity: 0.88; }
      `}</style>

      <div style={s.page}>
        {/* Header */}
        <div style={s.header}>
          <div style={s.headerInner}>
            <div style={s.logoMark}>
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <path
                  d="M5 11h12M11 5l6 6-6 6"
                  stroke={BRAND.green}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div>
              <p style={s.headerTitle}>Your Certificate is Ready</p>
              <p style={s.headerSub}>Kemin Animal Nutrition and Health Asia</p>
            </div>
          </div>
        </div>

        {/* Main */}
        <div style={s.main}>
          <div style={s.card}>
            {/* Card top */}
            <div style={s.cardTop}>
              <div style={s.iconWrap}>
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                  <rect
                    x="3"
                    y="2"
                    width="16"
                    height="18"
                    rx="2"
                    stroke="white"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M7 7h8M7 11h8M7 15h5"
                    stroke="white"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <circle cx="17" cy="17" r="4" fill={BRAND.yellow} />
                  <path
                    d="M15.5 17l1 1 2-2"
                    stroke={BRAND.green}
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div style={s.cardTopText}>
                <p style={s.cardTopTitle}>Certificate of Participation</p>
                <p style={s.cardTopSub}>
                  Your personalized certificate has been prepared. Download it
                  as a PDF below.
                </p>
              </div>
            </div>

            {/* Card body */}
            <div style={s.cardBody}>
              {/* Name preview */}
              <div style={s.previewBox}>
                <p style={s.previewLabel}>Certificate issued to</p>
                <p style={s.previewName}>{(user.name ?? "").toUpperCase()}</p>
                <p style={s.previewEmail}>{user.email}</p>
              </div>

              {/* Seminar info */}
              <div style={s.infoGrid}>
                <div style={s.infoItem}>
                  <p style={s.infoItemLabel}>Seminar</p>
                  <p style={s.infoItemValue}>From Droplets to DNA</p>
                </div>
                <div style={s.infoItem}>
                  <p style={s.infoItemLabel}>Date</p>
                  <p style={s.infoItemValue}>April 16, 2026</p>
                </div>
                <div style={s.infoItem}>
                  <p style={s.infoItemLabel}>Venue</p>
                  <p style={s.infoItemValue}>Vivere Hotel, Alabang</p>
                </div>
                <div style={s.infoItem}>
                  <p style={s.infoItemLabel}>CPD Units</p>
                  <p style={s.infoItemValue}>0.5 Units</p>
                </div>
              </div>

              <div style={s.divider} />

              {/* Status message */}
              {downloadState === "done" && (
                <div style={s.statusBox("done")}>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <circle cx="9" cy="9" r="8" fill={BRAND.green} />
                    <path
                      d="M5.5 9l2.5 2.5L12.5 6"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  Certificate downloaded successfully!
                </div>
              )}

              {downloadState === "error" && (
                <div style={s.statusBox("error")}>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <circle cx="9" cy="9" r="8" fill="#c0392b" />
                    <path
                      d="M9 5.5v4M9 12.5v.5"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                  {errorMsg || "Something went wrong. Please try again."}
                </div>
              )}

              {downloadState === "generating" && (
                <div style={s.statusBox("generating")}>
                  <div style={s.spinner} />
                  Generating your certificate…
                </div>
              )}

              {/* Download button */}
              {downloadState !== "done" ? (
                <button
                  type="button"
                  onClick={() => void handleDownload()}
                  disabled={downloadState === "generating"}
                  style={{
                    ...s.btnDownload,
                    ...(downloadState === "generating"
                      ? s.btnDownloadDisabled
                      : {}),
                  }}
                >
                  {downloadState === "generating" ? (
                    <>
                      <div style={s.spinner} />
                      Generating PDF…
                    </>
                  ) : (
                    <>
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 18 18"
                        fill="none"
                      >
                        <path
                          d="M9 2v10M5 8l4 4 4-4"
                          stroke="white"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M2 14h14"
                          stroke="white"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                        />
                      </svg>
                      {downloadState === "error"
                        ? "Try Again"
                        : "Download Certificate (PDF)"}
                    </>
                  )}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => void handleDownload()}
                  style={s.btnDone}
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M8 2v8M5 7l3 3 3-3"
                      stroke={BRAND.green}
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M2 13h12"
                      stroke={BRAND.green}
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                  Download Again
                </button>
              )}

              <p style={s.footer}>
                This certificate is generated automatically based on your
                registration.
                <br />
                AGR-2023-048-1700 · CPDD-14 Rev. 00
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
