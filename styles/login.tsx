export const BRAND = {
  green: "#1f773a",
  greenDark: "#165c2c",
  greenLight: "#e8f5ec",
  greenBorder: "rgba(31,119,58,0.2)",
  yellow: "#ffc200",
  yellowDark: "#e6ac00",
} as const;

export const styles = {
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

export function StepDot({ state, label }: StepDotProps) {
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

export type Step = "email" | "name";

export interface ApiResponse {
  valid?: boolean;
  details?: string;
}

export interface StepDotProps {
  state: "active" | "done" | "idle";
  label: string | React.ReactNode;
}
