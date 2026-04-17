import Icon from "./Icon";
const StatCard = ({ icon, label, value, color }) => (
  <div style={{
    background: "linear-gradient(145deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))",
    border: "1px solid rgba(255,255,255,0.08)", borderRadius: 18, padding: "28px 24px",
    display: "flex", alignItems: "center", gap: 18,
  }}>
    <div style={{ background: color, borderRadius: 14, padding: 14, display: "flex" }}>
      <Icon name={icon} size={24} />
    </div>
    <div>
      <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase" }}>{label}</div>
      <div style={{ color: "#fff", fontSize: 30, fontWeight: 800, fontFamily: "'Playfair Display', serif" }}>{value}</div>
    </div>
  </div>
);
export default StatCard;