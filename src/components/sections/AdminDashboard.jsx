import { useEffect, useState } from "react"
import Header from "../layout/Header"
import PageContainer from "../layout/PageContainer"
import { useNavigate } from "react-router-dom"

export default function AdminDashboard() {

    const navigate = useNavigate()
    const [applications, setApplications] = useState([])

    // ✅ AUTH CHECK
    useEffect(() => {
        const token = localStorage.getItem("admin-token")

        if (!token) {
            navigate("/admin/login")
        }
    }, [navigate])

    // ✅ FETCH APPLICATIONS
    const fetchApplications = async () => {
        try {
            const token = localStorage.getItem("admin-token")

            const res = await fetch("http://localhost:8080/api/applications", {
                headers: {
                    Authorization: `Bearer ${token}` // ✅ FIXED JWT
                }
            })

            if (res.status === 401) {
                // 🔥 token invalid / expired
                localStorage.removeItem("admin-token")
                navigate("/admin/login")
                return
            }

            if (!res.ok) {
                const errorText = await res.text()
                console.error("API ERROR:", errorText)
                setApplications([])
                return
            }

            const data = await res.json()

            if (Array.isArray(data)) {
                setApplications(data)
            } else {
                console.error("Invalid data format:", data)
                setApplications([])
            }

        } catch (err) {
            console.error("Fetch error:", err)
            setApplications([])
        }
    }

    useEffect(() => {
        fetchApplications()
    }, [])

    // ✅ UPDATE STATUS
    const updateStatus = async (id, status) => {
        try {
            const token = localStorage.getItem("admin-token")

            const res = await fetch(`http://localhost:8080/api/applications/${id}/status`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}` // ✅ FIXED JWT
                },
                body: JSON.stringify({ status })
            })

            if (res.status === 401) {
                localStorage.removeItem("admin-token")
                navigate("/admin/login")
                return
            }

            fetchApplications()

        } catch (err) {
            console.error("Update error:", err)
        }
    }

    // ✅ DOWNLOAD RESUME (token protected)
    const downloadResume = (id) => {
        const token = localStorage.getItem("admin-token")

        fetch(`http://localhost:8080/api/applications/${id}/resume`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
            .then(res => {
                if (res.status === 401) {
                    localStorage.removeItem("admin-token")
                    navigate("/admin/login")
                    return
                }
                return res.blob()
            })
            .then(blob => {
                if (!blob) return

                const url = window.URL.createObjectURL(blob)
                const a = document.createElement("a")
                a.href = url
                a.download = "resume"
                a.click()
            })
    }

    // ✅ LOGOUT
    const handleLogout = () => {
        localStorage.removeItem("admin-token")
        navigate("/admin/login")
    }

    return (
        <div className="min-h-screen bg-slate-50">

            <PageContainer>

                <Header step={3} totalSteps={3} />

                {/* 🔥 TOP BAR */}
                <div className="flex justify-between items-center mt-4">
                    <h1 className="text-2xl font-bold">HR Dashboard</h1>

                    <button
                        onClick={handleLogout}
                        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                    >
                        Logout
                    </button>
                </div>

                {/* HERO */}
                <div className="rounded-[32px] bg-gradient-to-r from-slate-900 to-slate-700 p-8 text-white shadow-lg mt-4">
                    <p className="text-slate-300">
                        Manage applications, update status, and review candidates.
                    </p>
                </div>

                {/* STATS */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">

                    <div className="bg-white p-6 rounded-2xl shadow">
                        <p className="text-sm text-gray-500">Total Applications</p>
                        <h2 className="text-2xl font-bold">{applications.length}</h2>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow">
                        <p className="text-sm text-gray-500">Shortlisted</p>
                        <h2 className="text-2xl font-bold">
                            {applications.filter(a => a.status === "SHORTLISTED").length}
                        </h2>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow">
                        <p className="text-sm text-gray-500">Rejected</p>
                        <h2 className="text-2xl font-bold">
                            {applications.filter(a => a.status === "REJECTED").length}
                        </h2>
                    </div>

                </div>

                {/* TABLE */}
                <div className="mt-6 bg-white rounded-3xl shadow-lg overflow-hidden">

                    <div className="p-6 border-b">
                        <h2 className="text-xl font-semibold">Applications</h2>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">

                            <thead className="bg-slate-100 text-slate-700">
                                <tr>
                                    <th className="p-4 text-left">Name</th>
                                    <th>Email</th>
                                    <th>Phone</th>
                                    <th>Role</th>
                                    <th>Status</th>
                                    <th>Resume</th>
                                </tr>
                            </thead>

                            <tbody>
                                {applications.length === 0 ? (
                                    <tr>
                                        <td colSpan="6" className="text-center p-6 text-gray-500">
                                            No applications found
                                        </td>
                                    </tr>
                                ) : (
                                    applications.map((app) => (
                                        <tr key={app.id} className="border-t hover:bg-slate-50">

                                            <td className="p-4 font-medium">{app.fullName}</td>

                                            <td>{app.email}</td>

                                            <td className="font-mono text-gray-700">
                                                <a href={`tel:${app.phone}`} className="text-blue-600 hover:underline">
                                                    {app.phone}
                                                </a>
                                            </td>

                                            <td>{app.selectedRole}</td>

                                            <td>
                                                <select
                                                    value={app.status}
                                                    onChange={(e) => updateStatus(app.id, e.target.value)}
                                                    className="rounded-xl border px-3 py-1 text-sm"
                                                >
                                                    <option value="SUBMITTED">SUBMITTED</option>
                                                    <option value="SHORTLISTED">SHORTLISTED</option>
                                                    <option value="REJECTED">REJECTED</option>
                                                </select>
                                            </td>

                                            <td>
                                                <button
                                                    onClick={() => downloadResume(app.id)}
                                                    className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-1 rounded-lg"
                                                >
                                                    Download
                                                </button>
                                            </td>

                                        </tr>
                                    ))
                                )}
                            </tbody>

                        </table>
                    </div>
                </div>

            </PageContainer>
        </div>
    )
}