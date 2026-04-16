"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { s, BRAND, DownloadState } from "@/styles/certificate";

// ─── Types ────────────────────────────────────────────────────────────────────

interface StoredUser {
  name?: string;
  email?: string;
}

export default function CertificatePage() {
  const [user, setUser] = useState<StoredUser | null>(null);
  const [downloadState, setDownloadState] = useState<DownloadState>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [checkingAuth, setCheckingAuth] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const checkAccess = async () => {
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

      try {
        const res = await fetch("/api/get-result", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: parsed.email }),
        });

        const data = await res.json();

        // ❌ No quiz result → go back
        if (!res.ok || !data.success) {
          router.replace("/quiz");
          return;
        }

        // ❌ Not passing (below 3)
        if (data.score < 3) {
          router.replace(`/result?score=${data.score}`);
          return;
        }

        // ✅ Passed → allow certificate
        setUser(parsed);
        setCheckingAuth(false);
      } catch (err) {
        console.error(err);
        router.replace("/");
      }
    };

    void checkAccess();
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

  if (checkingAuth) {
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

  if (!user) {
    return null; // or redirect already handled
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
