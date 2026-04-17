const Modal = ({ title, onClose, children }) => (
  <div style={{
    position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", backdropFilter: "blur(6px)",
    zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20,
  }} onClick={onClose}>
    <div onClick={e => e.stopPropagation()} style={{
      background: "linear-gradient(145deg, #1a1a2e, #16213e)",
      border: "1px solid rgba(255,255,255,0.1)", borderRadius: 20,
      padding: "36px 32px", width: "100%", maxWidth: 460,
      boxShadow: "0 32px 80px rgba(0,0,0,0.5)", animation: "fadeScale 0.25s ease",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
        <h2 style={{ margin: 0, color: "#fff", fontFamily: "'Playfair Display', serif", fontSize: 22 }}>{title}</h2>
        <button onClick={onClose} style={{ background: "rgba(255,255,255,0.1)", border: "none", color: "#fff", cursor: "pointer", borderRadius: 8, padding: "6px 10px" }}>×</button>
      </div>
      {children}
    </div>
  </div>
);
export default Modal;