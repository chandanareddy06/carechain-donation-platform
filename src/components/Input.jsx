const Input = ({ label, ...props }) => (
  <div style={{ marginBottom: 18 }}>
    {label && <label style={{ display: "block", color: "rgba(255,255,255,0.6)", fontSize: 12, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase", marginBottom: 8 }}>{label}</label>}
    <input {...props} style={{
      width: "100%", background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)",
      borderRadius: 10, padding: "12px 16px", color: "#fff", fontSize: 15, outline: "none",
      fontFamily: "'DM Sans', sans-serif", boxSizing: "border-box", transition: "border 0.2s",
      ...props.style,
    }} onFocus={e => e.target.style.border = "1px solid #f5576c"} onBlur={e => e.target.style.border = "1px solid rgba(255,255,255,0.12)"} />
  </div>
);
export default Input;