import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Login() {
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    async function handleLogin(e) {
        e.preventDefault();

        setError("");
        setIsLoading(true);

        try {
            const res = await api.post("/auth/login", {
                username,
                password
            });

            localStorage.setItem("token", res.data.token);

            navigate("/dashboard");
        } catch (err) {
            setError(
                err.response?.data?.message || "Login failed"
            );
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <main className="screen-shell flex min-h-screen items-center justify-center px-5 py-10">
            <form
                onSubmit={handleLogin}
                className="glass-card w-full max-w-md rounded-[1.75rem] p-8 sm:p-10"
            >
                <div className="mb-8 text-center">
                    <div className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-[#d5795c] text-2xl text-white shadow-lg shadow-[#d5795c]/30">✦</div>
                    <p className="text-sm font-bold uppercase tracking-[.18em] text-[#d5795c]">Host access</p>
                    <h1 className="mt-2 text-3xl font-bold text-[#f7f2e9]">Welcome back</h1>
                    <p className="mt-2 text-[#aaa79d]">Sign in to manage your quiz.</p>
                </div>

                <div className="mb-6 rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-[#c7c0b5]">
                    <div className="flex items-center justify-between gap-3">
                        <p className="font-semibold text-[#f7f2e9]">Demo host credentials</p>
                        <button
                            type="button"
                            onClick={() => {
                                setUsername("AdminIeeeQuiz");
                                setPassword("ieeeQuiz4478");
                            }}
                            className="rounded-lg bg-[#d5795c]/20 px-2.5 py-1 text-xs font-semibold text-[#f0ae7d] transition hover:bg-[#d5795c]/30"
                        >
                            Auto-fill
                        </button>
                    </div>
                    <p className="mt-2">
                        Username: <code className="text-[#f7f2e9]">AdminIeeeQuiz</code>
                    </p>
                    <p className="mt-0.5">
                        Password: <code className="text-[#f7f2e9]">ieeeQuiz4478</code>
                    </p>
                </div>
                
                {error && (
                    <p className="mb-5 rounded-xl border border-[#b95137]/40 bg-[#3d2417]/60 px-4 py-3 text-sm text-[#f0ae7d]">
                        {error}
                    </p>
                )}

                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="field-dark mb-4 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-[#f7f2e9] outline-none transition placeholder:text-[#8e8b83] focus:bg-white/10"
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="field-dark mb-6 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-[#f7f2e9] outline-none transition placeholder:text-[#8e8b83] focus:bg-white/10"
                />

                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full rounded-xl bg-[#d5795c] py-3 font-semibold text-white shadow-lg shadow-[#d5795c]/30 transition hover:bg-[#c96849] active:scale-[.99] disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {isLoading ? "Logging in..." : "Login"}
                </button>
            </form>
        </main>
    );
}
