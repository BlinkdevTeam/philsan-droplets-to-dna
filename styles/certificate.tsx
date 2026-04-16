export type DownloadState = "idle" | "generating" | "done" | "error";

export const BRAND = {
  green: "#1f773a",
  greenDark: "#165c2c",
  greenLight: "#e8f5ec",
  greenBorder: "rgba(31,119,58,0.2)",
  yellow: "#ffc200",
} as const;

export const s = {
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
