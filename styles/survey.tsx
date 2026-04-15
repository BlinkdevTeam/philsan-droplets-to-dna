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
    paddingBottom: "3rem",
  } satisfies React.CSSProperties,

  header: {
    background: BRAND.green,
    padding: "1.25rem 1.5rem",
    marginBottom: "2rem",
  } satisfies React.CSSProperties,

  headerInner: {
    maxWidth: "760px",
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
    lineHeight: 1.3,
  } satisfies React.CSSProperties,

  headerSub: {
    fontSize: "12px",
    color: "rgba(255,255,255,0.72)",
    margin: "2px 0 0",
  } satisfies React.CSSProperties,

  topicBanner: {
    maxWidth: "760px",
    margin: "0 auto 1.5rem",
    padding: "0 1rem",
  } satisfies React.CSSProperties,

  topicCard: {
    background: "#fff",
    border: `1px solid ${BRAND.greenBorder}`,
    borderLeft: `4px solid ${BRAND.yellow}`,
    borderRadius: "10px",
    padding: "14px 18px",
    display: "flex",
    gap: "14px",
    alignItems: "flex-start",
  } satisfies React.CSSProperties,

  topicLabel: {
    fontSize: "11px",
    fontWeight: 500,
    color: BRAND.green,
    textTransform: "uppercase" as const,
    letterSpacing: "0.06em",
    margin: "0 0 3px",
  } satisfies React.CSSProperties,

  topicTitle: {
    fontSize: "16px",
    fontWeight: 500,
    color: "#1a1a1a",
    margin: "0 0 6px",
  } satisfies React.CSSProperties,

  topicMeta: {
    fontSize: "13px",
    color: "#5a6a5a",
    margin: 0,
    lineHeight: 1.6,
  } satisfies React.CSSProperties,

  progressWrap: {
    maxWidth: "760px",
    margin: "0 auto 1.5rem",
    padding: "0 1rem",
  } satisfies React.CSSProperties,

  progressBar: {
    height: "4px",
    background: "#dde8dd",
    borderRadius: "4px",
    overflow: "hidden",
  } satisfies React.CSSProperties,

  progressFill: (pct: number): React.CSSProperties => ({
    height: "100%",
    width: `${pct}%`,
    background: BRAND.green,
    borderRadius: "4px",
    transition: "width 0.4s ease",
  }),

  progressLabel: {
    fontSize: "11px",
    color: "#7a8a7a",
    marginTop: "5px",
    textAlign: "right" as const,
  } satisfies React.CSSProperties,

  content: {
    maxWidth: "760px",
    margin: "0 auto",
    padding: "0 1rem",
    display: "flex",
    flexDirection: "column" as const,
    gap: "1.25rem",
  } satisfies React.CSSProperties,

  card: {
    background: "#fff",
    borderRadius: "14px",
    border: "0.5px solid #dde8dd",
    overflow: "hidden",
    boxShadow: "0 2px 12px rgba(31,119,58,0.06)",
  } satisfies React.CSSProperties,

  cardTitleRow: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "14px 18px",
    borderBottom: "0.5px solid #eaf0ea",
    background: BRAND.greenLight,
  } satisfies React.CSSProperties,

  sectionBadge: {
    width: "26px",
    height: "26px",
    borderRadius: "50%",
    background: BRAND.green,
    color: "#fff",
    fontSize: "12px",
    fontWeight: 500,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  } satisfies React.CSSProperties,

  cardTitle: {
    fontSize: "15px",
    fontWeight: 500,
    color: BRAND.greenDark,
    margin: 0,
  } satisfies React.CSSProperties,

  cardBody: {
    padding: "18px",
    display: "flex",
    flexDirection: "column" as const,
    gap: "14px",
  } satisfies React.CSSProperties,

  scaleHint: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "11px",
    color: "#9aaa9a",
    background: "#f8faf8",
    border: "0.5px solid #e2eae2",
    borderRadius: "6px",
    padding: "5px 10px",
    marginBottom: "4px",
  } satisfies React.CSSProperties,

  fieldBlock: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "6px",
  } satisfies React.CSSProperties,

  fieldLabel: {
    fontSize: "13px",
    fontWeight: 500,
    color: "#3a4a3a",
    margin: 0,
    lineHeight: 1.4,
  } satisfies React.CSSProperties,

  ratingBlock: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "6px",
  } satisfies React.CSSProperties,

  ratingPills: {
    display: "flex",
    flexWrap: "wrap" as const,
    gap: "6px",
  } satisfies React.CSSProperties,

  ratingPill: {
    width: "40px",
    height: "36px",
    borderRadius: "8px",
    border: "1px solid #d1ddd1",
    background: "#fff",
    fontSize: "14px",
    fontWeight: 500,
    color: "#5a6a5a",
    cursor: "pointer",
    transition: "all 0.15s",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  } satisfies React.CSSProperties,

  ratingPillActive: {
    background: BRAND.green,
    border: `1px solid ${BRAND.green}`,
    color: "#fff",
  } satisfies React.CSSProperties,

  optionList: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "6px",
  } satisfies React.CSSProperties,

  optionLabel: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    cursor: "pointer",
    padding: "6px 10px",
    borderRadius: "8px",
    border: "0.5px solid #e2eae2",
    background: "#fafcfa",
    transition: "background 0.12s",
  } satisfies React.CSSProperties,

  radioInput: {
    accentColor: BRAND.green,
    width: "15px",
    height: "15px",
    flexShrink: 0,
  } satisfies React.CSSProperties,

  optionText: {
    fontSize: "13px",
    color: "#3a4a3a",
  } satisfies React.CSSProperties,

  textInput: {
    width: "100%",
    height: "38px",
    border: "1px solid #d1ddd1",
    borderRadius: "8px",
    padding: "0 12px",
    fontSize: "13px",
    color: "#1a1a1a",
    backgroundColor: "#fff",
    outline: "none",
    boxSizing: "border-box" as const,
  } satisfies React.CSSProperties,

  textarea: {
    width: "100%",
    border: "1px solid #d1ddd1",
    borderRadius: "8px",
    padding: "10px 12px",
    fontSize: "13px",
    color: "#1a1a1a",
    backgroundColor: "#fff",
    outline: "none",
    resize: "vertical" as const,
    lineHeight: 1.6,
    boxSizing: "border-box" as const,
    fontFamily: "inherit",
  } satisfies React.CSSProperties,

  rangeHint: {
    fontWeight: 400,
    color: "#9aaa9a",
    fontSize: "12px",
  } satisfies React.CSSProperties,

  divider: {
    height: "1px",
    background: "#eaf0ea",
  } satisfies React.CSSProperties,

  remarkLabel: {
    fontSize: "12px",
    fontWeight: 500,
    color: BRAND.green,
    textTransform: "uppercase" as const,
    letterSpacing: "0.05em",
    margin: 0,
  } satisfies React.CSSProperties,

  submitRow: {
    display: "flex",
    justifyContent: "flex-end",
    marginTop: "0.5rem",
  } satisfies React.CSSProperties,

  btnSubmit: {
    height: "44px",
    padding: "0 2rem",
    background: BRAND.green,
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    fontSize: "14px",
    fontWeight: 500,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    transition: "background 0.15s",
  } satisfies React.CSSProperties,

  btnDisabled: {
    opacity: 0.6,
    cursor: "not-allowed",
  } satisfies React.CSSProperties,

  yellowAccent: {
    width: "40px",
    height: "3px",
    background: BRAND.yellow,
    borderRadius: "2px",
    margin: "4px 0 0",
  } satisfies React.CSSProperties,
};
