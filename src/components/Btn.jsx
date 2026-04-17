const Btn = ({ children, variant = "primary", size = "md", disabled, loading, ...props }) => {
  const styles = {
    primary: { background: "linear-gradient(135deg, #f5576c, #f093fb)", color: "#fff", border: "none" },
    ghost: { background: "rgba(255,255,255,0.07)", color: "#fff", border: "1px solid rgba(255,255,255,0.15)" },
    danger: { background: "linear-gradient(135deg, #ff4757, #ff6b81)", color: "#fff", border: "none" },
    success: { background: "linear-gradient(135deg, #2ed573, #1abc9c)", color: "#fff", border: "none" },
  };
  const sizes = { sm: { padding: "8px 16px", fontSize: 13 }, md: { padding: "12px 24px", fontSize: 15 }, lg: { padding: "16px 36px", fontSize: 17 } };
  return (
    <button disabled={disabled || loading} {...props} style={{
      ...styles[variant], ...sizes[size],
      borderRadius: 10, cursor: disabled || loading ? "not-allowed" : "pointer", fontFamily: "'DM Sans', sans-serif",
      fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 8,
      opacity: disabled || loading ? 0.6 : 1, transition: "all 0.2s", outline: "none",
      ...props.style,
    }}>
      {loading ? "…" : children}
    </button>
  );
};
export default Btn;
