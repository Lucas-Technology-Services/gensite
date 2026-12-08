export const theme = {
  colors: {
    bg: "#f6f7fb",
    surface: "#ffffff",
    surfaceAlt: "#f1f4fb",
    border: "#e6e9f2",
    borderStrong: "#d6dbe8",
    text: "#0f172a",
    textMuted: "#5b6478",
    textFaint: "#8a93a6",
    primary: "#4f46e5",
    primaryHover: "#4338ca",
    primarySoft: "#eef0ff",
    accent: "#0ea5e9",
    accentSoft: "#e6f6fe",
    success: "#16a34a",
    successSoft: "#e8f7ee",
    warning: "#d97706",
    warningSoft: "#fdf3e3",
    danger: "#dc2626",
    dangerSoft: "#fdeaea",
    dark: "#0b1020",
    darkSurface: "#121a2e",
    darkBorder: "#222b45",
  },
  radii: {
    sm: "8px",
    md: "12px",
    lg: "16px",
    xl: "22px",
    pill: "999px",
  },
  shadows: {
    sm: "0 1px 2px rgba(15, 23, 42, 0.06)",
    md: "0 8px 24px rgba(15, 23, 42, 0.08)",
    lg: "0 20px 50px rgba(15, 23, 42, 0.14)",
    glow: "0 12px 40px rgba(79, 70, 229, 0.35)",
  },
  gradients: {
    brand: "linear-gradient(135deg, #6366f1 0%, #4f46e5 45%, #7c3aed 100%)",
    brandSoft: "linear-gradient(135deg, #eef0ff 0%, #f5f0ff 100%)",
    dark: "linear-gradient(160deg, #0b1020 0%, #101a33 55%, #0b1020 100%)",
    mesh: "radial-gradient(900px 600px at 8% 0%, rgba(99,102,241,0.30), transparent 60%), radial-gradient(900px 700px at 100% 20%, rgba(124,58,237,0.28), transparent 55%), radial-gradient(800px 600px at 60% 110%, rgba(14,165,233,0.25), transparent 60%)",
  },
  fonts: {
    display:
      '"Sora", "Inter", system-ui, -apple-system, "Segoe UI", sans-serif',
    body: '"Inter", system-ui, -apple-system, "Segoe UI", sans-serif',
  },
} as const;

export type Theme = typeof theme;
