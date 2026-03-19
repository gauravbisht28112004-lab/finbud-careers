import { useState } from "react"
import { useNavigate } from "react-router-dom"

const LOGO = "data:image/webp;base64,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"

function FinBudLogo({ size = 44 }) {
    return (
        <img
            src={LOGO}
            alt="FinBud Financial"
            style={{ width: size, height: size, borderRadius: 10, objectFit: "contain", background: "#fff", padding: 3, flexShrink: 0 }}
        />
    )
}

function EyeIcon() {
    return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
        </svg>
    )
}
function EyeOffIcon() {
    return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round">
            <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94" />
            <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19" />
            <line x1="1" y1="1" x2="23" y2="23" />
        </svg>
    )
}
function Spinner() {
    return (
        <div style={{ width: 15, height: 15, borderRadius: "50%", border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "#fff", animation: "fbSpin 0.7s linear infinite" }} />
    )
}

export default function AdminLogin() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [showPassword, setShowPassword] = useState(false)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")
    const navigate = useNavigate()

    const handleLogin = async (e) => {
        e.preventDefault()
        setError("")
        if (!email || !password) { setError("Please fill in both fields."); return }
        try {
            setLoading(true)
            const res = await fetch("http://localhost:8080/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: email.trim(), password: password.trim() })
            })
            let data
            try { data = await res.json() } catch { data = {} }
            if (!res.ok) { setError(data?.message || "Invalid email or password."); return }
            if (!data.token) { setError("No token received."); return }
            localStorage.setItem("admin-token", data.token)
            navigate("/admin")
        } catch {
            setError("Cannot reach the server. Is the backend running on port 8080?")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div style={{ display: "flex", minHeight: "100vh", fontFamily: "'Segoe UI',system-ui,sans-serif" }}>
            <style>{`
        @keyframes fbSpin { to { transform: rotate(360deg); } }
        .fb-left { display: flex !important; }
        @media (max-width: 1023px) { .fb-left { display: none !important; } }
        .fb-input { width:100%; padding:12px 14px; border-radius:12px; border:1.5px solid #e2e8f0; background:#f8fafc; font-size:14px; color:#0f172a; outline:none; font-family:inherit; box-sizing:border-box; transition: border-color 0.2s, box-shadow 0.2s; }
        .fb-input:focus { border-color:#10b981 !important; box-shadow:0 0 0 3px rgba(16,185,129,0.12) !important; }
        .fb-input::placeholder { color:#94a3b8; }
        .fb-btn:hover:not(:disabled) { background:#1e293b !important; transform: translateY(-1px); }
        .fb-btn:disabled { background:#94a3b8 !important; cursor:wait; }
        * { box-sizing:border-box; }
      `}</style>

            {/* LEFT BRANDING PANEL */}
            <div className="fb-left" style={{ display: "none", width: "52%", padding: "52px", background: "linear-gradient(145deg,#0f172a 0%,#1a2744 55%,#0f172a 100%)", flexDirection: "column", justifyContent: "space-between", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", inset: 0, opacity: 0.05, backgroundImage: "radial-gradient(#fff 1px,transparent 1px)", backgroundSize: "28px 28px", pointerEvents: "none" }} />
                <div style={{ position: "absolute", top: -120, right: -120, width: 440, height: 440, borderRadius: "50%", background: "radial-gradient(circle,rgba(16,185,129,0.18) 0%,transparent 70%)", pointerEvents: "none" }} />
                <div style={{ position: "absolute", bottom: -80, left: -80, width: 320, height: 320, borderRadius: "50%", background: "radial-gradient(circle,rgba(59,130,246,0.12) 0%,transparent 70%)", pointerEvents: "none" }} />

                {/* Top brand */}
                <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 12 }}>
                    <FinBudLogo size={46} />
                    <div>
                        <div style={{ fontSize: 11, color: "#64748b", marginBottom: 3 }}>Part of Finance Buddha</div>
                        <div style={{ fontSize: 15, fontWeight: 700, color: "#fff" }}>FinBud Financial</div>
                    </div>
                </div>

                {/* Headline */}
                <div style={{ position: "relative" }}>
                    <span style={{ display: "inline-block", fontSize: 11, fontWeight: 700, color: "#10b981", background: "rgba(16,185,129,0.12)", border: "1px solid rgba(16,185,129,0.3)", padding: "5px 14px", borderRadius: 999, marginBottom: 20 }}>
                        HR Admin Portal
                    </span>
                    <h1 style={{ color: "#f8fafc", fontSize: 40, fontWeight: 800, lineHeight: 1.2, margin: "0 0 16px", letterSpacing: "-0.5px" }}>
                        Manage your<br />
                        <span style={{ color: "#10b981" }}>talent pipeline</span><br />
                        with ease.
                    </h1>
                    <p style={{ color: "#94a3b8", fontSize: 14, lineHeight: 1.75, maxWidth: 340, marginBottom: 24 }}>
                        Review applications, shortlist candidates, and download resumes — secured behind JWT authentication.
                    </p>
                    {["Real-time application tracking", "Secure JWT-authenticated access", "One-click resume preview & download"].map(t => (
                        <div key={t} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 11 }}>
                            <div style={{ width: 20, height: 20, borderRadius: "50%", background: "rgba(16,185,129,0.15)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                                    <path d="M1.5 5L4 7.5L8.5 2.5" stroke="#10b981" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>
                            <span style={{ color: "#cbd5e1", fontSize: 13 }}>{t}</span>
                        </div>
                    ))}
                </div>

                {/* Stats */}
                <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 0 }}>
                    {[["10K+", "Clients Served"], ["₹500Cr+", "Loans Disbursed"], ["50+", "Bank Partners"]].map(([v, l], i) => (
                        <div key={l} style={{ display: "flex", alignItems: "center", gap: 0 }}>
                            {i > 0 && <div style={{ width: 1, height: 36, background: "rgba(255,255,255,0.1)", margin: "0 24px" }} />}
                            <div>
                                <div style={{ color: "#fff", fontSize: 22, fontWeight: 800 }}>{v}</div>
                                <div style={{ color: "#64748b", fontSize: 11, marginTop: 3 }}>{l}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* RIGHT LOGIN PANEL */}
            <div style={{ flex: 1, background: "#f8fafc", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 24px" }}>

                {/* Brand above card */}
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24, maxWidth: 420, width: "100%" }}>
                    <FinBudLogo size={48} />
                    <div>
                        <div style={{ fontSize: 11, color: "#94a3b8", marginBottom: 3 }}>Part of Finance Buddha</div>
                        <div style={{ fontSize: 16, fontWeight: 700, color: "#0f172a" }}>FinBud Financial</div>
                    </div>
                </div>

                {/* Card */}
                <div style={{ width: "100%", maxWidth: 420, background: "#fff", borderRadius: 24, padding: "36px 32px", boxShadow: "0 4px 32px rgba(0,0,0,0.08),0 1px 4px rgba(0,0,0,0.04)", border: "1px solid #e2e8f0" }}>

                    {/* Shield */}
                    <div style={{ width: 50, height: 50, borderRadius: 14, background: "#f0fdf4", border: "1px solid #bbf7d0", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 18 }}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path d="M12 2L3 7V12C3 16.55 6.84 20.74 12 22C17.16 20.74 21 16.55 21 12V7L12 2Z" fill="#dcfce7" stroke="#10b981" strokeWidth="1.5" strokeLinejoin="round" />
                            <path d="M9 12L11 14L15 10" stroke="#10b981" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>

                    <div style={{ color: "#0f172a", fontSize: 23, fontWeight: 800, marginBottom: 5, letterSpacing: "-0.3px" }}>Admin Login</div>
                    <div style={{ color: "#94a3b8", fontSize: 13, marginBottom: 22 }}>Sign in to access the HR Dashboard</div>

                    {error && (
                        <div style={{ background: "#fef2f2", border: "1px solid #fecaca", color: "#dc2626", fontSize: 13, padding: "10px 14px", borderRadius: 10, marginBottom: 16 }}>
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleLogin}>
                        <div style={{ marginBottom: 14 }}>
                            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#475569", marginBottom: 6 }}>Email Address</label>
                            <input className="fb-input" type="email" placeholder="admin@finbud.com" value={email} onChange={e => { setEmail(e.target.value); setError("") }} required />
                        </div>

                        <div style={{ marginBottom: 24 }}>
                            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#475569", marginBottom: 6 }}>Password</label>
                            <div style={{ position: "relative" }}>
                                <input className="fb-input" type={showPassword ? "text" : "password"} placeholder="Enter your password" value={password} onChange={e => { setPassword(e.target.value); setError("") }} required style={{ paddingRight: 46 }} />
                                <button type="button" onClick={() => setShowPassword(v => !v)} title={showPassword ? "Hide" : "Show"} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", padding: 4, display: "flex", alignItems: "center" }}>
                                    {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                                </button>
                            </div>
                        </div>

                        <button type="submit" disabled={loading} className="fb-btn" style={{ width: "100%", padding: "13px 0", borderRadius: 12, border: "none", background: "#0f172a", color: "#fff", fontSize: 14, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, fontFamily: "inherit", letterSpacing: "0.2px", transition: "background 0.2s, transform 0.2s" }}>
                            {loading ? (
                                <><Spinner /> Signing in…</>
                            ) : (
                                <>
                                    Sign In to Dashboard
                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                        <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </>
                            )}
                        </button>
                    </form>
                </div>

                <p style={{ color: "#94a3b8", fontSize: 12, marginTop: 20, textAlign: "center" }}>
                    FinBud Financial · A Finance Buddha Initiative
                </p>
            </div>
        </div>
    )
}