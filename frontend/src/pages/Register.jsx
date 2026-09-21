import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";
import AuthBrand from "../components/AuthBrand";

function Register() {
    const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      navigate("/dashboard");
    }
  }, [navigate]);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");



    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await api.post("/auth/register", {
                name,
                email,
                password,
            });

            alert("Registration successful!");
            navigate("/");
        } catch (error) {
            alert(error.response?.data?.message || "Registration failed");
        }
    };

    return (
        <div className="flex min-h-screen bg-cream">
            <AuthBrand
                kicker="Begin with intention."
                highlight="yes"
                rest="starts with showing up."
            />

            <div className="relative flex flex-1 items-center justify-center px-5 py-10 sm:px-10">
                <div className="absolute left-5 top-5 flex items-center gap-2 lg:hidden">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gold text-navy">
                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
                            <path d="M5 12.5 10 17l9-10" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>
                    <span className="text-sm font-semibold text-navy">stride / prep</span>
                </div>
                <div className="absolute right-6 top-6 hidden items-center gap-2 text-xs text-muted sm:flex">
                    <span className="h-2 w-2 rounded-full bg-[#2f6b4f]" />
                    Private workspace
                </div>

                <div className="w-full max-w-md">
                    <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#e7dfd0] bg-white text-navy shadow-[0_8px_24px_rgba(27,39,68,0.06)]">
                        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
                            <circle cx="12" cy="8" r="3.25" stroke="currentColor" strokeWidth="1.8" />
                            <path d="M5.5 19c.8-3.2 3.4-5 6.5-5s5.7 1.8 6.5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                        </svg>
                    </div>

                    <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-muted">
                        Create workspace
                    </p>
                    <h2 className="font-display mt-2 text-4xl font-medium tracking-tight text-navy">
                        Set up your desk.
                    </h2>
                    <p className="mt-3 text-sm text-muted">
                        Start tracking problems, plans, and interviews in one place.
                    </p>

                    <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                        <div>
                            <label className="label" htmlFor="name">
                                Name
                            </label>
                            <input
                                id="name"
                                type="text"
                                placeholder="Your name"
                                className="field"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                        </div>

                        <div>
                            <label className="label" htmlFor="email">
                                Student email
                            </label>
                            <input
                                id="email"
                                type="email"
                                placeholder="you@university.edu"
                                className="field"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        <div>
                            <label className="label" htmlFor="password">
                                Password
                            </label>
                            <input
                                id="password"
                                type="password"
                                placeholder="At least 6 characters"
                                className="field"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>

                        <button type="submit" className="btn-primary w-full gap-2">
                            Create your workspace
                            <span aria-hidden="true">→</span>
                        </button>
                    </form>

                    <p className="mt-6 text-center text-sm text-muted">
                        Already have an account?{" "}
                        <Link to="/" className="font-semibold text-navy underline decoration-gold underline-offset-4">
                            Sign in
                        </Link>
                    </p>

                    <p className="mt-10 text-center text-[10px] uppercase tracking-[0.22em] text-[#b0aa9e]">
                        Built for the season between “not yet” and “got it”
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Register;
