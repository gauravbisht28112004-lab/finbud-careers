import { useState } from "react"
import { useNavigate } from "react-router-dom"

export default function AdminLogin() {

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)

    const navigate = useNavigate()

    const handleLogin = async (e) => {
        e.preventDefault()

        if (!email || !password) {
            alert("Please enter email and password")
            return
        }

        try {
            setLoading(true)

            const res = await fetch("http://localhost:8080/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: email.trim(),       // ✅ FIX
                    password: password.trim()  // ✅ FIX
                })
            })

            let data
            try {
                data = await res.json()
            } catch {
                data = await res.text()
            }

            if (!res.ok) {
                console.error("Login failed:", data)
                alert(data.message || data || "Invalid email or password")
                return
            }

            if (!data.token) {
                alert("Token not received from server")
                return
            }

            localStorage.setItem("admin-token", data.token)

            console.log("✅ Token stored:", data.token)

            navigate("/admin")

        } catch (err) {
            console.error("Login error:", err)
            alert("Server error. Please try again.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">

            <form
                onSubmit={handleLogin}
                className="bg-white p-8 rounded-2xl shadow w-80"
            >

                <h2 className="text-xl font-bold mb-4 text-center">
                    Admin Login 🔐
                </h2>

                <input
                    type="email"
                    placeholder="Email"
                    className="w-full mb-3 p-2 border rounded"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Password"
                    className="w-full mb-4 p-2 border rounded"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button
                    type="submit"
                    disabled={loading}
                    className={`w-full py-2 rounded text-white ${loading
                        ? "bg-gray-400"
                        : "bg-slate-900 hover:bg-slate-800"
                        }`}
                >
                    {loading ? "Logging in..." : "Login"}
                </button>

            </form>
        </div>
    )
}