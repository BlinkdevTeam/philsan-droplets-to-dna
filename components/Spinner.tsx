"use client";
import "../app/globals.css";

export default function Spinner() {
  return (
    <div style={styles.overlay}>
      <div style={styles.spinner} />
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  overlay: {
    position: "fixed",
    inset: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "white",
    zIndex: 9999,
  },
  spinner: {
    width: 40,
    height: 40,
    border: "4px solid #ddd",
    borderTop: "4px solid black",
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
  },
};
