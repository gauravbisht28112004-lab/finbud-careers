import { useEffect, useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import {
    Users, XCircle, ClockIcon, Search,
    Download, Eye, X, LogOut, FileText,
    ChevronDown, UserCheck, AlertCircle, ArrowLeft
} from "lucide-react"

// ── Finance Buddha Logo — unique gradient ID to avoid conflicts ────────────
function FinBudLogo({ size = 36 }) {
    const uid = "fbgDash"
    return (
        <svg width={size} height={size} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0, display: "block" }}>
            <defs>
                <radialGradient id={uid} cx="40%" cy="35%" r="65%">
                    <stop offset="0%" stopColor="#7ec8f0" />
                    <stop offset="100%" stopColor="#3a7fc1" />
                </radialGradient>
            </defs>
            {/* Head */}
            <circle cx="50" cy="18" r="14" fill={`url(#${uid})`} />
            {/* Body */}
            <ellipse cx="50" cy="54" rx="24" ry="20" fill={`url(#${uid})`} />
            {/* Left leg */}
            <ellipse cx="28" cy="72" rx="18" ry="9" fill={`url(#${uid})`} transform="rotate(-18 28 72)" />
            {/* Right leg */}
            <ellipse cx="72" cy="72" rx="18" ry="9" fill={`url(#${uid})`} transform="rotate(18 72 72)" />
            {/* Gem */}
            <circle cx="50" cy="54" r="5" fill="white" opacity="0.55" />
            {/* Shine */}
            <circle cx="44" cy="13" r="4" fill="white" opacity="0.25" />
        </svg>
    )
}

// ── Status config ──────────────────────────────────────────────────────────
const STATUS_CONFIG = {
    SUBMITTED: { label: "Submitted", color: "bg-blue-100 text-blue-700 border border-blue-200" },
    SHORTLISTED: { label: "Shortlisted", color: "bg-emerald-100 text-emerald-700 border border-emerald-200" },
    REJECTED: { label: "Rejected", color: "bg-red-100 text-red-700 border border-red-200" },
}

// Roles that exist in the hiring form
const ROLES = ["All Roles", "Financial Analyst", "Telecaller", "Team Leader", "MIS Executive", "Developer"]

// ── Stat Card ──────────────────────────────────────────────────────────────
function StatCard({ icon: Icon, label, value, iconColor, iconBg }) {
    return (
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex items-center gap-4">
            <div className={`${iconBg} p-3 rounded-xl`}><Icon className={`h-5 w-5 ${iconColor}`} /></div>
            <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">{label}</p>
                <h3 className="text-2xl font-bold text-slate-900 mt-0.5">{value}</h3>
            </div>
        </div>
    )
}

// ── Resume Viewer ──────────────────────────────────────────────────────────
function ResumeViewer({ id, token }) {
    const [blobUrl, setBlobUrl] = useState(null)
    const [error, setError] = useState(false)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        let objectUrl
            ; (async () => {
                try {
                    const res = await fetch(`http://localhost:8080/api/applications/${id}/resume`, {
                        headers: { Authorization: `Bearer ${token}` }
                    })
                    if (!res.ok) throw new Error()
                    const raw = await res.blob()
                    const pdf = new Blob([raw], { type: "application/pdf" })
                    objectUrl = URL.createObjectURL(pdf)
                    setBlobUrl(objectUrl)
                } catch { setError(true) }
                finally { setLoading(false) }
            })()
        return () => { if (objectUrl) URL.revokeObjectURL(objectUrl) }
    }, [id, token])

    if (loading) return (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: 420, color: "#94a3b8", gap: 12 }}>
            <style>{`@keyframes rv_spin{to{transform:rotate(360deg)}}`}</style>
            <div style={{ width: 32, height: 32, borderRadius: "50%", border: "3px solid #e2e8f0", borderTopColor: "#475569", animation: "rv_spin 0.8s linear infinite" }} />
            <p style={{ fontSize: 14 }}>Loading resume…</p>
        </div>
    )
    if (error) return (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: 420, color: "#94a3b8", gap: 8 }}>
            <AlertCircle style={{ width: 40, height: 40, opacity: 0.4 }} />
            <p style={{ fontSize: 14 }}>Could not load preview.</p>
        </div>
    )
    return <iframe src={blobUrl} title="Resume" style={{ width: "100%", minHeight: 560, border: "none", display: "block" }} />
}

// ── Resume Modal ───────────────────────────────────────────────────────────
function ResumeModal({ app, onClose, onDownload }) {
    const token = localStorage.getItem("admin-token")
    if (!app) return null
    return (
        <div style={{ position: "fixed", inset: 0, zIndex: 50, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)", padding: 16 }} onClick={onClose}>
            <div style={{ background: "#fff", borderRadius: 24, boxShadow: "0 24px 80px rgba(0,0,0,0.3)", width: "100%", maxWidth: 860, maxHeight: "90vh", display: "flex", flexDirection: "column", overflow: "hidden" }} onClick={e => e.stopPropagation()}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 20px", borderBottom: "1px solid #f1f5f9", background: "#f8fafc" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <div style={{ background: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: 10, padding: 8, display: "flex" }}>
                            <FileText style={{ width: 18, height: 18, color: "#3b82f6" }} />
                        </div>
                        <div>
                            <p style={{ fontWeight: 700, color: "#0f172a", fontSize: 14, margin: 0 }}>{app.fullName}'s Resume</p>
                            <p style={{ color: "#94a3b8", fontSize: 12, margin: 0 }}>{app.selectedRole} · {app.email}</p>
                        </div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <button onClick={() => onDownload(app.id, app.fullName)} style={{ display: "flex", alignItems: "center", gap: 6, background: "#0f172a", color: "#fff", border: "none", borderRadius: 10, padding: "8px 16px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
                            <Download style={{ width: 14, height: 14 }} /> Download
                        </button>
                        <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", padding: 6, borderRadius: 8, color: "#64748b", display: "flex" }}>
                            <X style={{ width: 18, height: 18 }} />
                        </button>
                    </div>
                </div>
                <div style={{ flex: 1, overflowY: "auto", background: "#f1f5f9" }}>
                    <ResumeViewer id={app.id} token={token} />
                </div>
            </div>
        </div>
    )
}

// ══════════════════════════════════════════════════════════════════════════════
export default function AdminDashboard() {
    const navigate = useNavigate()
    const [applications, setApplications] = useState([])
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState("")
    const [filterStatus, setFilterStatus] = useState("ALL")
    const [filterRole, setFilterRole] = useState("All Roles")
    const [previewApp, setPreviewApp] = useState(null)
    const [updatingId, setUpdatingId] = useState(null)

    useEffect(() => { if (!localStorage.getItem("admin-token")) navigate("/admin/login") }, [navigate])

    const fetchApplications = async () => {
        try {
            const token = localStorage.getItem("admin-token")
            const res = await fetch("http://localhost:8080/api/applications", {
                headers: { Authorization: `Bearer ${token}` }
            })
            if (res.status === 401) { localStorage.removeItem("admin-token"); navigate("/admin/login"); return }
            const data = await res.json()
            setApplications(Array.isArray(data) ? data : [])
        } catch { setApplications([]) }
        finally { setLoading(false) }
    }
    useEffect(() => { fetchApplications() }, [])

    const updateStatus = async (id, status) => {
        setUpdatingId(id)
        try {
            const token = localStorage.getItem("admin-token")
            const res = await fetch(`http://localhost:8080/api/applications/${id}/status`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                body: JSON.stringify({ status })
            })
            if (res.status === 401) { localStorage.removeItem("admin-token"); navigate("/admin/login"); return }
            setApplications(prev => prev.map(a => a.id === id ? { ...a, status } : a))
        } catch (err) { console.error(err) }
        finally { setUpdatingId(null) }
    }

    const downloadResume = async (id, candidateName) => {
        const token = localStorage.getItem("admin-token")
        try {
            const res = await fetch(`http://localhost:8080/api/applications/${id}/resume`, {
                headers: { Authorization: `Bearer ${token}` }
            })
            if (res.status === 401) { localStorage.removeItem("admin-token"); navigate("/admin/login"); return }
            const disp = res.headers.get("Content-Disposition") || ""
            const match = disp.match(/filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/)
            const filename = match ? match[1].replace(/['"]/g, "") : `${candidateName}-resume.pdf`
            const raw = await res.blob()
            const pdf = new Blob([raw], { type: "application/pdf" })
            const url = window.URL.createObjectURL(pdf)
            const a = document.createElement("a")
            a.href = url; a.download = filename
            document.body.appendChild(a); a.click(); document.body.removeChild(a)
            window.URL.revokeObjectURL(url)
        } catch (err) { console.error(err) }
    }

    const handleLogout = () => { localStorage.removeItem("admin-token"); navigate("/admin/login") }

    // Filtered list — search + status + role
    const filtered = applications.filter(app => {
        const q = search.toLowerCase()
        const matchSearch = !q || [app.fullName, app.email, app.selectedRole].some(v => v?.toLowerCase().includes(q))
        const matchStatus = filterStatus === "ALL" || app.status === filterStatus
        const matchRole = filterRole === "All Roles" || app.selectedRole === filterRole
        return matchSearch && matchStatus && matchRole
    })

    const counts = {
        total: applications.length,
        submitted: applications.filter(a => a.status === "SUBMITTED").length,
        shortlisted: applications.filter(a => a.status === "SHORTLISTED").length,
        rejected: applications.filter(a => a.status === "REJECTED").length,
    }

    return (
        <div className="min-h-screen bg-slate-50">

            {/* ── ATTRACTIVE BACK TO CAREERS BUTTON ── */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-4">
                <Link
                    to="/"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-white bg-gradient-to-r from-slate-800 to-slate-700 hover:from-slate-700 hover:to-slate-600 px-4 py-2 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 group"
                >
                    <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
                    Back to Careers
                </Link>
            </div>

            {/* ── STICKY TOP NAV ── */}
            <header className="bg-white border-b border-slate-200 sticky top-0 z-30 mt-3">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <FinBudLogo size={40} />
                        <div>
                            <p className="text-[10px] text-slate-400 leading-none mb-0.5">Part of Finance Buddha</p>
                            <p className="text-sm font-semibold text-slate-900">HR Dashboard</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="text-sm text-slate-400 hidden sm:block">admin@finbud.com</span>
                        <button onClick={handleLogout} className="inline-flex items-center gap-2 text-sm bg-red-50 hover:bg-red-100 text-red-600 px-3 py-2 rounded-xl border border-red-100 transition font-medium">
                            <LogOut className="h-4 w-4" /><span className="hidden sm:inline">Logout</span>
                        </button>
                    </div>
                </div>
            </header>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">

                {/* ── HERO ── */}
                <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 sm:p-8 text-white overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />
                    <div className="absolute bottom-0 left-20 w-40 h-40 bg-blue-500/10 rounded-full blur-2xl translate-y-1/2 pointer-events-none" />
                    <div className="relative">
                        <span className="inline-block text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3 py-1 rounded-full mb-3">Talent Management</span>
                        <h1 className="text-2xl sm:text-3xl font-bold">Manage Candidates</h1>
                        <p className="text-slate-400 mt-1 text-sm">Review applications, update status, and download resumes — all in one place.</p>
                    </div>
                </div>

                {/* ── STAT CARDS ── */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <StatCard icon={Users} label="Total" value={counts.total} iconColor="text-slate-600" iconBg="bg-slate-100" />
                    <StatCard icon={ClockIcon} label="Submitted" value={counts.submitted} iconColor="text-blue-600" iconBg="bg-blue-50" />
                    <StatCard icon={UserCheck} label="Shortlisted" value={counts.shortlisted} iconColor="text-emerald-600" iconBg="bg-emerald-50" />
                    <StatCard icon={XCircle} label="Rejected" value={counts.rejected} iconColor="text-red-500" iconBg="bg-red-50" />
                </div>

                {/* ── TABLE CARD ── */}
                <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">

                    {/* Toolbar */}
                    <div className="px-6 py-4 border-b border-slate-100 flex flex-col lg:flex-row lg:items-center gap-3 justify-between">
                        <h2 className="text-base font-semibold text-slate-900">Applications</h2>

                        <div className="flex flex-wrap gap-2">

                            {/* Search */}
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                <input
                                    type="text"
                                    placeholder="Search name, email…"
                                    value={search}
                                    onChange={e => setSearch(e.target.value)}
                                    className="pl-9 pr-4 py-2 text-sm rounded-xl border border-slate-200 bg-slate-50 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 w-48"
                                />
                            </div>

                            {/* Role Filter */}
                            <div className="relative">
                                <select
                                    value={filterRole}
                                    onChange={e => setFilterRole(e.target.value)}
                                    className="appearance-none pl-3 pr-8 py-2 text-sm rounded-xl border border-slate-200 bg-slate-50 outline-none focus:border-emerald-400 cursor-pointer font-medium text-slate-700"
                                >
                                    {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
                                </select>
                                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
                            </div>

                            {/* Status Filter */}
                            <div className="relative">
                                <select
                                    value={filterStatus}
                                    onChange={e => setFilterStatus(e.target.value)}
                                    className="appearance-none pl-3 pr-8 py-2 text-sm rounded-xl border border-slate-200 bg-slate-50 outline-none focus:border-emerald-400 cursor-pointer font-medium text-slate-700"
                                >
                                    <option value="ALL">All Status</option>
                                    <option value="SUBMITTED">Submitted</option>
                                    <option value="SHORTLISTED">Shortlisted</option>
                                    <option value="REJECTED">Rejected</option>
                                </select>
                                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
                            </div>

                            {/* Clear filters button — only show when active */}
                            {(filterRole !== "All Roles" || filterStatus !== "ALL" || search) && (
                                <button
                                    onClick={() => { setFilterRole("All Roles"); setFilterStatus("ALL"); setSearch("") }}
                                    className="px-3 py-2 text-sm rounded-xl border border-red-100 bg-red-50 text-red-500 hover:bg-red-100 transition font-medium"
                                >
                                    Clear filters
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Table */}
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wide">
                                    <th className="px-6 py-3 text-left font-semibold w-10">#</th>
                                    <th className="px-4 py-3 text-left font-semibold">Candidate</th>
                                    <th className="px-4 py-3 text-left font-semibold hidden md:table-cell">Phone</th>
                                    <th className="px-4 py-3 text-left font-semibold">Role</th>
                                    <th className="px-4 py-3 text-left font-semibold">Status</th>
                                    <th className="px-4 py-3 text-left font-semibold">Resume</th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <tr><td colSpan="6" className="text-center py-14 text-slate-400">
                                        <div className="w-7 h-7 border-4 border-slate-200 border-t-slate-600 rounded-full animate-spin mx-auto mb-2" />
                                        Loading applications…
                                    </td></tr>
                                ) : filtered.length === 0 ? (
                                    <tr><td colSpan="6" className="text-center py-14 text-slate-400">
                                        <Users className="h-8 w-8 mx-auto mb-2 opacity-30" />
                                        No applications match your filters
                                    </td></tr>
                                ) : filtered.map((app, i) => {
                                    const cfg = STATUS_CONFIG[app.status] || STATUS_CONFIG.SUBMITTED
                                    return (
                                        <tr key={app.id} className="hover:bg-slate-50/80 transition-colors border-t border-slate-100">
                                            <td className="px-6 py-4 text-slate-300 font-mono text-xs">{i + 1}</td>
                                            <td className="px-4 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-700 to-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0">
                                                        {app.fullName?.charAt(0)?.toUpperCase() || "?"}
                                                    </div>
                                                    <div>
                                                        <p className="font-semibold text-slate-800">{app.fullName}</p>
                                                        <p className="text-xs text-slate-400">{app.email}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-4 py-4 hidden md:table-cell">
                                                <a href={`tel:${app.phone}`} className="text-blue-500 hover:underline font-mono text-xs">{app.phone}</a>
                                            </td>
                                            <td className="px-4 py-4">
                                                <span className="bg-slate-100 text-slate-600 text-xs font-medium px-2.5 py-1 rounded-lg whitespace-nowrap">{app.selectedRole}</span>
                                            </td>
                                            <td className="px-4 py-4">
                                                <div className="relative inline-block">
                                                    <select
                                                        value={app.status}
                                                        disabled={updatingId === app.id}
                                                        onChange={e => updateStatus(app.id, e.target.value)}
                                                        className={`appearance-none text-xs font-semibold pl-3 pr-7 py-1.5 rounded-xl cursor-pointer border outline-none transition ${cfg.color} ${updatingId === app.id ? "opacity-50 cursor-wait" : ""}`}
                                                    >
                                                        <option value="SUBMITTED">Submitted</option>
                                                        <option value="SHORTLISTED">Shortlisted</option>
                                                        <option value="REJECTED">Rejected</option>
                                                    </select>
                                                    <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-3 w-3 pointer-events-none opacity-50" />
                                                </div>
                                            </td>
                                            <td className="px-4 py-4">
                                                <div className="flex items-center gap-2">
                                                    <button onClick={() => setPreviewApp(app)} title="Preview Resume"
                                                        className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-500 transition">
                                                        <Eye className="h-4 w-4" />
                                                    </button>
                                                    <button onClick={() => downloadResume(app.id, app.fullName)} title="Download Resume"
                                                        className="p-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white transition">
                                                        <Download className="h-4 w-4" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </table>
                    </div>

                    {!loading && (
                        <div className="px-6 py-3 border-t border-slate-100 text-xs text-slate-400 flex items-center justify-between">
                            <span>Showing <span className="font-semibold text-slate-600">{filtered.length}</span> of <span className="font-semibold text-slate-600">{applications.length}</span> applications</span>
                            {filtered.length !== applications.length && (
                                <span className="text-emerald-600 font-medium">Filters active</span>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {previewApp && <ResumeModal app={previewApp} onClose={() => setPreviewApp(null)} onDownload={downloadResume} />}
        </div>
    )
}