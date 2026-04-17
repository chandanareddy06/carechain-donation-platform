import Icon from "./Icon";

const Navbar = ({ user, page, setPage, logout, navItems }) => {
  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 100,
      background: "rgba(13,13,26,0.85)", backdropFilter: "blur(20px)",
      borderBottom: "1px solid rgba(255,255,255,0.07)", padding: "0 32px",
      display: "flex", alignItems: "center", height: 68,
    }}>
      
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginRight: 40 }}>
        <div style={{ background: "linear-gradient(135deg, #f5576c, #f093fb)", borderRadius: 10, padding: 8, display: "flex" }}>
          <Icon name="heart" size={18} />
        </div>
        <span style={{ color: "#fff", fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 800 }}>
          GiveForward
        </span>
      </div>

      {/* Navigation Buttons */}
      <div style={{ display: "flex", gap: 4, flex: 1 }}>
        {navItems.map(n => (
          <button
            key={n.id}
            onClick={() => setPage(n.id)}
            style={{
              background: page === n.id ? "rgba(245,87,108,0.15)" : "transparent",
              border: "none",
              color: page === n.id ? "#f5576c" : "rgba(255,255,255,0.5)",
              padding: "8px 18px",
              borderRadius: 10,
              cursor: "pointer",
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 600,
              fontSize: 14,
              display: "flex",
              alignItems: "center",
              gap: 8,
              transition: "all 0.2s",
            }}
          >
            <Icon name={n.icon} size={16} />
            {n.label}
          </button>
        ))}
      </div>

      {/* User Info + Logout */}
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ textAlign: "right" }}>
          <div style={{ color: "#fff", fontWeight: 700, fontSize: 14 }}>
            {user.name}
          </div>
          <div style={{
            color: user.role === "ADMIN" ? "#f5576c" : "rgba(255,255,255,0.4)",
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: 1
          }}>
            {user.role}
          </div>
        </div>

        <button
          onClick={logout}
          style={{
            background: "rgba(255,255,255,0.07)",
            border: "1px solid rgba(255,255,255,0.12)",
            color: "rgba(255,255,255,0.6)",
            padding: "8px 14px",
            borderRadius: 10,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 6,
            fontSize: 13,
          }}
        >
          <Icon name="logout" size={14} />
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;