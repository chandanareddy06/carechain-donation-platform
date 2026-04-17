import { useState, useEffect, useCallback } from "react";

const API = "http://localhost:8080";

// ─── Utility ────────────────────────────────────────────────────────────────
const api = async (path, opts = {}) => {
  const res = await fetch(`http://localhost:8080${path}`, {
    headers: { "Content-Type": "application/json" },
    ...opts,
  });

  const text = await res.text();

  if (!res.ok) {
    let message = text || "Request failed";

    try {
      const err = JSON.parse(text);
      message = err.error || message;
    } catch (e) {
      // keep message as plain text
    }

    throw new Error(message);
  }

  return text ? JSON.parse(text) : {};
};
// ─── Icons (inline SVG) ─────────────────────────────────────────────────────
const Icon = ({ name, size = 20 }) => {
  const icons = {
    heart: <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />,
    target: <><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></>,
    users: <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>,
    dollar: <><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></>,
    plus: <><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></>,
    logout: <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></>,
    trash: <><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></>,
    edit: <><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></>,
    check: <polyline points="20 6 9 17 4 12" />,
    x: <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>,
    campaign: <><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></>,
    shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
    gift: <><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {icons[name]}
    </svg>
  );
};

// ─── Toast ───────────────────────────────────────────────────────────────────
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

// ─── Progress Bar ────────────────────────────────────────────────────────────
const ProgressBar = ({ value, target }) => {
  const pct = Math.min((value / target) * 100, 100);
  return (
    <div style={{ width: "100%", background: "rgba(255,255,255,0.1)", borderRadius: 99, height: 8, overflow: "hidden" }}>
      <div style={{
        width: `${pct}%`, height: "100%",
        background: "linear-gradient(90deg, #f093fb, #f5576c)",
        borderRadius: 99, transition: "width 0.8s cubic-bezier(.4,0,.2,1)",
      }} />
    </div>
  );
};

// ─── Modal ───────────────────────────────────────────────────────────────────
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

// ─── Input ───────────────────────────────────────────────────────────────────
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

const Textarea = ({ label, ...props }) => (
  <div style={{ marginBottom: 18 }}>
    {label && <label style={{ display: "block", color: "rgba(255,255,255,0.6)", fontSize: 12, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase", marginBottom: 8 }}>{label}</label>}
    <textarea {...props} rows={3} style={{
      width: "100%", background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)",
      borderRadius: 10, padding: "12px 16px", color: "#fff", fontSize: 15, outline: "none",
      fontFamily: "'DM Sans', sans-serif", boxSizing: "border-box", resize: "vertical",
    }} onFocus={e => e.target.style.border = "1px solid #f5576c"} onBlur={e => e.target.style.border = "1px solid rgba(255,255,255,0.12)"} />
  </div>
);

// ─── Button ──────────────────────────────────────────────────────────────────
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

// ─── Stat Card ────────────────────────────────────────────────────────────────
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

// ─── Campaign Card ────────────────────────────────────────────────────────────
const CampaignCard = ({ campaign, user, onDonate, onDelete, onEdit }) => {
  const pct = Math.min(Math.round((campaign.collectedAmount / campaign.targetAmount) * 100), 100);
  const colors = ["#f5576c","#4facfe","#43e97b","#fa709a","#fee140","#a18cd1"];
  const accent = colors[campaign.id % colors.length];

  return (
    <div style={{
      background: "linear-gradient(145deg, #1e1e3a, #16213e)",
      border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20,
      overflow: "hidden", transition: "transform 0.25s, box-shadow 0.25s",
      cursor: "default",
    }}
    onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 20px 60px rgba(0,0,0,0.4)"; }}
    onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
      <div style={{ height: 6, background: accent }} />
      <div style={{ padding: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
          <h3 style={{ margin: 0, color: "#fff", fontFamily: "'Playfair Display', serif", fontSize: 19, lineHeight: 1.3 }}>{campaign.title}</h3>
          {pct === 100 && <span style={{ background: "rgba(46,213,115,0.2)", color: "#2ed573", fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 99, letterSpacing: 1 }}>FUNDED</span>}
        </div>
        <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 14, lineHeight: 1.6, margin: "0 0 20px" }}>{campaign.description}</p>

        <div style={{ marginBottom: 16 }}>
          <ProgressBar value={campaign.collectedAmount} target={campaign.targetAmount} />
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10 }}>
            <span style={{ color: "#fff", fontWeight: 700, fontSize: 16 }}>₹{campaign.collectedAmount.toLocaleString()}</span>
            <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 13 }}>{pct}% of ₹{campaign.targetAmount.toLocaleString()}</span>
          </div>
        </div>

        {campaign.createdBy && (
          <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 12, marginBottom: 18 }}>by {campaign.createdBy.name}</div>
        )}

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {user && (
            <Btn variant="primary" size="sm" onClick={() => onDonate(campaign)}>
              <Icon name="heart" size={14} /> Donate
            </Btn>
          )}
          {user?.role === "ADMIN" && (
            <>
              <Btn variant="ghost" size="sm" onClick={() => onEdit(campaign)}><Icon name="edit" size={14} /></Btn>
              <Btn variant="danger" size="sm" onClick={() => onDelete(campaign.id)}><Icon name="trash" size={14} /></Btn>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

// ─── Auth Page ────────────────────────────────────────────────────────────────
const AuthPage = ({ onLogin }) => {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "USER" });
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const submit = async () => {
    setErr(""); setLoading(true);
    try {
      let user;
      if (mode === "login") {
        user = await api("/users/login", { method: "POST", body: JSON.stringify({ email: form.email, password: form.password }) });
      } else {
        user = await api("/users/register", { method: "POST", body: JSON.stringify(form) });
      }
      onLogin(user);
    } catch (e) {
      setErr(e.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
  minHeight: "100vh",
  backgroundImage: "linear-gradient(rgba(7, 21, 38, 0.78), rgba(7, 21, 38, 0.82)), url('https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1600&q=80')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: 20,
}}>
      {/* Floating orbs */}
      <div style={{ position: "fixed", top: "10%", left: "15%", width: 300, height: 300, background: "radial-gradient(circle, rgba(245,87,108,0.15), transparent)", borderRadius: "50%", filter: "blur(40px)", pointerEvents: "none" }} />
      <div style={{ position: "fixed", bottom: "15%", right: "10%", width: 400, height: 400, background: "radial-gradient(circle, rgba(79,172,254,0.12), transparent)", borderRadius: "50%", filter: "blur(50px)", pointerEvents: "none" }} />

      <div style={{ width: "100%", maxWidth: 440 }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{
  display: "inline-flex",
  background: "linear-gradient(135deg, #ff4d6d, #ff758f)",
  borderRadius: "50%",
  padding: 18,
  marginBottom: 16,
  boxShadow: "0 8px 25px rgba(255, 77, 109, 0.4)"
}}>
  <div style={{ color: "#fff" }}>
    <Icon name="heart" size={32} />
  </div>

          </div>
          <h1 style={{ margin: 0, color: "#fff", fontFamily: "'Playfair Display', serif", fontSize: 34 }}>CareChain</h1>
          <p style={{ margin: "8px 0 0", color: "rgba(255,255,255,0.45)", fontSize: 15 }}>Donate.Save.Repeat</p>
        </div>

        <div style={{
          background: "linear-gradient(145deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))",
          border: "1px solid rgba(255,255,255,0.1)", borderRadius: 24, padding: "40px 36px",
          backdropFilter: "blur(20px)",
        }}>
          {/* Tab toggle */}
          <div style={{ display: "flex", background: "rgba(0,0,0,0.3)", borderRadius: 12, padding: 4, marginBottom: 32 }}>
            {["login", "register"].map(m => (
              <button key={m} onClick={() => { setMode(m); setErr(""); }} style={{
                flex: 1, padding: "10px", border: "none", borderRadius: 9, cursor: "pointer",
                background: mode === m ? "linear-gradient(135deg, #f5576c, #f093fb)" : "transparent",
                color: "#fff", fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 14,
                textTransform: "capitalize", transition: "all 0.2s",
              }}>{m}</button>
            ))}
          </div>

          {mode === "register" && (
            <>
              <Input label="Full Name" placeholder="Your name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              <div style={{ marginBottom: 18 }}>
                <label style={{ display: "block", color: "rgba(255,255,255,0.6)", fontSize: 12, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase", marginBottom: 8 }}>Role</label>
                <select value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} style={{
                  width: "100%", background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: 10, padding: "12px 16px", color: "#fff", fontSize: 15, outline: "none",
                  fontFamily: "'DM Sans', sans-serif",
                }}>
                  <option value="USER">Donor (USER)</option>
                  <option value="ADMIN">Campaign Admin</option>
                </select>
              </div>
            </>
          )}

          <Input label="Email" type="email" placeholder="you@example.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          <Input label="Password" type="password" placeholder="••••••••" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />

          {err && <div style={{ color: "#ff6b81", fontSize: 13, background: "rgba(255,71,87,0.12)", borderRadius: 8, padding: "10px 14px", marginBottom: 20 }}>{err}</div>}

          <Btn variant="primary" size="lg" loading={loading} onClick={submit} style={{ width: "100%", justifyContent: "center" }}>
            {mode === "login" ? "Sign In" : "Create Account"}
          </Btn>
        </div>
      </div>
    </div>
  );
};

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(sessionStorage.getItem("dp_user")); } catch { return null; }
  });
  const [page, setPage] = useState("campaigns");
  const [campaigns, setCampaigns] = useState([]);
  const [donations, setDonations] = useState([]);
  const [stats, setStats] = useState({ users: 0, campaigns: 0, donations: 0 });
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(false);

  // Modals
  const [donateModal, setDonateModal] = useState(null); // campaign
  const [donateAmt, setDonateAmt] = useState("");
  const [campaignModal, setCampaignModal] = useState(null); // null | "new" | campaign obj
  const [campaignForm, setCampaignForm] = useState({ title: "", description: "", targetAmount: "" });

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  const logout = () => { sessionStorage.removeItem("dp_user"); setUser(null); };
  const login = (u) => { sessionStorage.setItem("dp_user", JSON.stringify(u)); setUser(u); };

  const loadCampaigns = useCallback(async () => {
    setLoading(true);
    try { setCampaigns(await api("/campaigns/all")); }
    catch { showToast("Failed to load campaigns", "error"); }
    finally { setLoading(false); }
  }, []);

  const loadDonations = useCallback(async () => {
    try { setDonations(await api("/donations/all")); } catch {}
  }, []);

  const loadStats = useCallback(async () => {
    try {
      const [users, campaigns, donations] = await Promise.all([
        api("/admin/total-users"), api("/admin/total-campaigns"), api("/admin/total-donations"),
      ]);
      setStats({ users, campaigns, donations });
    } catch {}
  }, []);

  useEffect(() => {
    if (user) { loadCampaigns(); loadStats(); if (user.role === "ADMIN") loadDonations(); }
  }, [user]);

  if (!user) return <AuthPage onLogin={login} />;

  // ── Make Donation ──
  const handleDonate = async () => {
  if (!donateAmt || isNaN(donateAmt) || +donateAmt <= 0) {
    return showToast("Enter a valid amount", "error");
  }

  try {
    const payload = {
      campaignId: donateModal.id,
      amount: Number(donateAmt),
    };

    console.log("Sending donation payload:", payload);

    await api("/donations/donate", {
      method: "POST",
      body: JSON.stringify(payload),
    });

    showToast(`Donated ₹${donateAmt} to ${donateModal.title}! 💖`);
    setDonateModal(null);
    setDonateAmt("");
    loadCampaigns();
loadStats();
loadDonations();
  } catch (e) {
    console.error("Donation failed:", e);
    showToast(e.message || "Donation failed", "error");
  }
};

  // ── Campaign CRUD ──
  const openNewCampaign = () => { setCampaignForm({ title: "", description: "", targetAmount: "" }); setCampaignModal("new"); };
  const openEditCampaign = (c) => { setCampaignForm({ title: c.title, description: c.description, targetAmount: c.targetAmount }); setCampaignModal(c); };

  const saveCampaign = async () => {
    try {
      if (campaignModal === "new") {
        await api(`/campaigns/add?userId=${user.id}`, { method: "POST", body: JSON.stringify({ ...campaignForm, targetAmount: +campaignForm.targetAmount, collectedAmount: 0 }) });
        showToast("Campaign created!");
      } else {
        await api(`/campaigns/update/${campaignModal.id}?userId=${user.id}`, { method: "PUT", body: JSON.stringify({ ...campaignForm, targetAmount: +campaignForm.targetAmount }) });
        showToast("Campaign updated!");
      }
      setCampaignModal(null); loadCampaigns(); loadStats();
    } catch (e) { showToast(e.message, "error"); }
  };

  const deleteCampaign = async (id) => {
    if (!confirm("Delete this campaign?")) return;
    try {
      await api(`/campaigns/delete/${id}?userId=${user.id}`, { method: "DELETE" });
      showToast("Campaign deleted"); loadCampaigns(); loadStats();
    } catch (e) { showToast(e.message, "error"); }
  };

  const navItems = [
    { id: "campaigns", label: "Campaigns", icon: "campaign" },
    { id: "admin", label: "Dashboard", icon: "shield", adminOnly: true },
    { id: "donations", label: "Donations", icon: "gift", adminOnly: true },
  ].filter(n => !n.adminOnly || user.role === "ADMIN");

  return (
    <div style={{ minHeight: "100vh", background: "#0d0d1a", fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=DM+Sans:wght@400;500;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes fadeScale { from { opacity:0; transform:scale(0.94); } to { opacity:1; transform:scale(1); } }
        @keyframes slideUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
        ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background:#0d0d1a; } ::-webkit-scrollbar-thumb { background:#333; border-radius:3px; }
      `}</style>

      {/* ── Nav ── */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 100,
        background: "rgba(13,13,26,0.85)", backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(255,255,255,0.07)", padding: "0 32px",
        display: "flex", alignItems: "center", height: 68,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginRight: 40 }}>
          <div style={{ background: "linear-gradient(135deg, #f5576c, #f093fb)", borderRadius: 10, padding: 8, display: "flex" }}>
            <Icon name="heart" size={18} />
          </div>
          <span style={{ color: "#fff", fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 800 }}>CareChain</span>
        </div>

        <div style={{ display: "flex", gap: 4, flex: 1 }}>
          {navItems.map(n => (
            <button key={n.id} onClick={() => setPage(n.id)} style={{
              background: page === n.id ? "rgba(245,87,108,0.15)" : "transparent",
              border: "none", color: page === n.id ? "#f5576c" : "rgba(255,255,255,0.5)",
              padding: "8px 18px", borderRadius: 10, cursor: "pointer",
              fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 14,
              display: "flex", alignItems: "center", gap: 8, transition: "all 0.2s",
            }}>
              <Icon name={n.icon} size={16} /> {n.label}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ textAlign: "right" }}>
            <div style={{ color: "#fff", fontWeight: 700, fontSize: 14 }}>{user.name}</div>
            <div style={{ color: user.role === "ADMIN" ? "#f5576c" : "rgba(255,255,255,0.4)", fontSize: 11, fontWeight: 600, letterSpacing: 1 }}>{user.role}</div>
          </div>
          <button onClick={logout} style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.6)", padding: "8px 14px", borderRadius: 10, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontSize: 13 }}>
            <Icon name="logout" size={14} /> Logout
          </button>
        </div>
      </nav>

      {/* ── Content ── */}
      <main style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 24px" }}>

        {/* ─── Campaigns ─── */}
        {page === "campaigns" && (
          <>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 36 }}>
              <div>
                <h1 style={{ color: "#fff", fontFamily: "'Playfair Display', serif", fontSize: 38, fontWeight: 800, lineHeight: 1.2 }}>
                  Active <span style={{ background: "linear-gradient(135deg,#f5576c,#f093fb)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Campaigns</span>
                </h1>
                <p style={{ color: "rgba(255,255,255,0.45)", marginTop: 8, fontSize: 15 }}>{campaigns.length} campaigns need your support</p>
              </div>
              {user.role === "ADMIN" && (
                <Btn variant="primary" onClick={openNewCampaign}>
                  <Icon name="plus" size={16} /> New Campaign
                </Btn>
              )}
            </div>

            {loading ? (
              <div style={{ textAlign: "center", color: "rgba(255,255,255,0.3)", padding: 80, fontSize: 18 }}>Loading campaigns…</div>
            ) : campaigns.length === 0 ? (
              <div style={{ textAlign: "center", padding: 80 }}>
                <div style={{ fontSize: 64, marginBottom: 16 }}>🌱</div>
                <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 18 }}>No campaigns yet</div>
                {user.role === "ADMIN" && <Btn variant="primary" onClick={openNewCampaign} style={{ marginTop: 20 }}>Create First Campaign</Btn>}
              </div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 24 }}>
                {campaigns.map(c => (
                  <CampaignCard key={c.id} campaign={c} user={user}
                    onDonate={setDonateModal}
                    onDelete={deleteCampaign}
                    onEdit={openEditCampaign}
                  />
                ))}
              </div>
            )}
          </>
        )}

        {/* ─── Admin Dashboard ─── */}
        {page === "admin" && user.role === "ADMIN" && (
          <>
            <h1 style={{ color: "#fff", fontFamily: "'Playfair Display', serif", fontSize: 38, fontWeight: 800, marginBottom: 8 }}>Dashboard</h1>
            <p style={{ color: "rgba(255,255,255,0.4)", marginBottom: 36, fontSize: 15 }}>Platform-wide overview</p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 20, marginBottom: 40 }}>
              <StatCard icon="users" label="Total Users" value={stats.users} color="linear-gradient(135deg, #4facfe, #00f2fe)" />
              <StatCard icon="campaign" label="Campaigns" value={stats.campaigns} color="linear-gradient(135deg, #f5576c, #f093fb)" />
              <StatCard icon="dollar" label="Total Raised" value={`₹${Number(stats.donations).toLocaleString()}`} color="linear-gradient(135deg, #43e97b, #38f9d7)" />
            </div>

            <div style={{ background: "linear-gradient(145deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01))", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20, padding: 28 }}>
              <h2 style={{ color: "#fff", fontFamily: "'Playfair Display', serif", marginBottom: 20, fontSize: 22 }}>Campaign Performance</h2>
              {campaigns.map(c => (
                <div key={c.id} style={{ marginBottom: 20 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                    <span style={{ color: "#fff", fontWeight: 600, fontSize: 14 }}>{c.title}</span>
                    <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 13 }}>₹{c.collectedAmount.toLocaleString()} / ₹{c.targetAmount.toLocaleString()}</span>
                  </div>
                  <ProgressBar value={c.collectedAmount} target={c.targetAmount} />
                </div>
              ))}
            </div>
          </>
        )}

        {/* ─── Donations ─── */}
        {page === "donations" && user.role === "ADMIN" && (
          <>
            <h1 style={{ color: "#fff", fontFamily: "'Playfair Display', serif", fontSize: 38, fontWeight: 800, marginBottom: 8 }}>All Donations</h1>
            <p style={{ color: "rgba(255,255,255,0.4)", marginBottom: 36, fontSize: 15 }}>{donations.length} total donations recorded</p>

            <div style={{ background: "linear-gradient(145deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01))", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20, overflow: "hidden" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ background: "rgba(255,255,255,0.04)" }}>
                    {["ID", "Donor", "Campaign", "Amount"].map(h => (
                      <th key={h} style={{ padding: "16px 20px", color: "rgba(255,255,255,0.5)", fontWeight: 700, fontSize: 12, letterSpacing: 1, textTransform: "uppercase", textAlign: "left" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {donations.map((d, i) => (
                    <tr key={d.id} style={{ borderTop: "1px solid rgba(255,255,255,0.05)", background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.015)" }}>
                      <td style={{ padding: "14px 20px", color: "rgba(255,255,255,0.3)", fontSize: 13 }}>#{d.id}</td>
                      <td style={{ padding: "14px 20px", color: "#fff", fontSize: 14, fontWeight: 600 }}>{d.user?.name || "—"}</td>
                      <td style={{ padding: "14px 20px", color: "rgba(255,255,255,0.7)", fontSize: 14 }}>{d.campaign?.title || "—"}</td>
                      <td style={{ padding: "14px 20px" }}>
                        <span style={{ background: "rgba(46,213,115,0.15)", color: "#2ed573", fontWeight: 700, padding: "4px 12px", borderRadius: 8, fontSize: 14 }}>₹{d.amount.toLocaleString()}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {donations.length === 0 && <div style={{ textAlign: "center", padding: 60, color: "rgba(255,255,255,0.25)" }}>No donations yet</div>}
            </div>
          </>
        )}
      </main>

      {/* ─── Donate Modal ─── */}
      {donateModal && (
        <Modal title={`Donate to "${donateModal.title}"`} onClose={() => { setDonateModal(null); setDonateAmt(""); }}>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 14, marginBottom: 24, lineHeight: 1.6 }}>{donateModal.description}</p>
          <div style={{ background: "rgba(245,87,108,0.08)", borderRadius: 12, padding: "14px 18px", marginBottom: 24, display: "flex", justifyContent: "space-between" }}>
            <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 13 }}>Raised so far</span>
            <span style={{ color: "#f5576c", fontWeight: 700 }}>₹{donateModal.collectedAmount.toLocaleString()} / ₹{donateModal.targetAmount.toLocaleString()}</span>
          </div>

          <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
            {[100, 500, 1000, 5000].map(a => (
              <button key={a} onClick={() => setDonateAmt(String(a))} style={{
                background: donateAmt === String(a) ? "linear-gradient(135deg,#f5576c,#f093fb)" : "rgba(255,255,255,0.07)",
                border: "1px solid rgba(255,255,255,0.12)", color: "#fff", borderRadius: 8, padding: "8px 16px",
                cursor: "pointer", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 14,
              }}>₹{a}</button>
            ))}
          </div>

          <Input label="Custom Amount (₹)" type="number" placeholder="Enter amount" value={donateAmt} onChange={e => setDonateAmt(e.target.value)} />

          <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
            <Btn variant="ghost" onClick={() => { setDonateModal(null); setDonateAmt(""); }}>Cancel</Btn>
            <Btn variant="success" onClick={handleDonate} disabled={!donateAmt}><Icon name="heart" size={15} /> Donate ₹{donateAmt || "..."}</Btn>
          </div>
        </Modal>
      )}

      {/* ─── Campaign Modal ─── */}
      {campaignModal && (
        <Modal title={campaignModal === "new" ? "New Campaign" : "Edit Campaign"} onClose={() => setCampaignModal(null)}>
          <Input label="Campaign Title" placeholder="A compelling title" value={campaignForm.title} onChange={e => setCampaignForm({ ...campaignForm, title: e.target.value })} />
          <Textarea label="Description" placeholder="Describe your campaign…" value={campaignForm.description} onChange={e => setCampaignForm({ ...campaignForm, description: e.target.value })} />
          <Input label="Target Amount (₹)" type="number" placeholder="e.g. 50000" value={campaignForm.targetAmount} onChange={e => setCampaignForm({ ...campaignForm, targetAmount: e.target.value })} />
          <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
            <Btn variant="ghost" onClick={() => setCampaignModal(null)}>Cancel</Btn>
            <Btn variant="primary" onClick={saveCampaign} disabled={!campaignForm.title || !campaignForm.targetAmount}>
              <Icon name="check" size={15} /> {campaignModal === "new" ? "Create" : "Save"}
            </Btn>
          </div>
        </Modal>
      )}

      {toast && <Toast msg={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}