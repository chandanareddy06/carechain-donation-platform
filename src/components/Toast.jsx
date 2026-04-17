import Icon from "./Icon";

const Toast = ({ msg, type, onClose }) => (
  <div style={{
    position: "fixed", bottom: 28, right: 28, zIndex: 9999,
    background: type === "error" ? "#ff4757" : "#2ed573",
    color: "#fff", padding: "14px 22px", borderRadius: 12,
    fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 14,
    boxShadow: "0 8px 32px rgba(0,0,0,0.22)", display: "flex", alignItems: "center", gap: 10,
    animation: "slideUp 0.3s ease",
  }}>
    <Icon name={type === "error" ? "x" : "check"} size={16} />
    {msg}
    <button onClick={onClose} style={{ background: "none", border: "none", color: "#fff", cursor: "pointer", marginLeft: 8 }}>×</button>
  </div>
);

export default Toast;