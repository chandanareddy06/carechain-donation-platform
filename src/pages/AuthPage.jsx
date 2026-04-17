import { useState } from "react";
import { api } from "../services/api";
import Icon from "../components/Icon";
import Input from "../components/Input";
import Btn from "../components/Btn";
function AuthPage({ onLogin }) {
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
            minHeight: "100vh", background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
            display: "flex", alignItems: "center", justifyContent: "center", padding: 20,
        }}>
            {/* Floating orbs */}
            <div style={{ position: "fixed", top: "10%", left: "15%", width: 300, height: 300, background: "radial-gradient(circle, rgba(245,87,108,0.15), transparent)", borderRadius: "50%", filter: "blur(40px)", pointerEvents: "none" }} />
            <div style={{ position: "fixed", bottom: "15%", right: "10%", width: 400, height: 400, background: "radial-gradient(circle, rgba(79,172,254,0.12), transparent)", borderRadius: "50%", filter: "blur(50px)", pointerEvents: "none" }} />

            <div style={{ width: "100%", maxWidth: 440 }}>
                {/* Logo */}
                <div style={{ textAlign: "center", marginBottom: 40 }}>
                    <div style={{ display: "inline-flex", background: "linear-gradient(135deg, #f5576c, #f093fb)", borderRadius: 18, padding: 16, marginBottom: 16 }}>
                        <Icon name="heart" size={32} />
                    </div>
                    <h1 style={{ margin: 0, color: "#fff", fontFamily: "'Playfair Display', serif", fontSize: 34 }}>GiveForward</h1>
                    <p style={{ margin: "8px 0 0", color: "rgba(255,255,255,0.45)", fontSize: 15 }}>Empower change, one donation at a time</p>
                </div>

                <div style={{
                    background: "linear-gradient(145deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))",
                    border: "1px solid rgba(255,255,255,0.1)", borderRadius: 24, padding: "40px 36px",
                    backdropFilter: "blur(20px)",
                }}>
                    {/* Tab toggle */}
                    <div style={{ display: "flex", background: "rgba(0,0,0,0.3)", borderRadius: 12, padding: 4, marginBottom: 32 }}>
                        {["login", "register"].map(m => (
                            <button key={m} onClick={() => { setMode(m); setErr(""); } } style={{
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
}
export default AuthPage;