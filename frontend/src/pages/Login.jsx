import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";
import AuthBrand from "../components/AuthBrand";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  //paste
    useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      navigate("/dashboard");
    }
  }, []);


  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);

      alert("Login successful!");
      navigate("/dashboard");
    } catch (error) {
      alert(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="flex min-h-screen bg-cream">
      <AuthBrand
        kicker="Small steps. Strong signal."
        highlight="yes"
        rest="is a practice away."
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
              <path d="M7 11V8a5 5 0 0 1 10 0v3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              <rect x="5" y="11" width="14" height="10" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
            </svg>
          </div>

          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-muted">
            Welcome back
          </p>
          <h2 className="font-display mt-2 text-4xl font-medium tracking-tight text-navy">
            Pick up your pace.
          </h2>
          <p className="mt-3 text-sm text-muted">
            Sign in to return to today’s preparation.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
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
              Continue to my workspace
              <span aria-hidden="true">→</span>
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-muted">
            New to stride?{" "}
            <Link to="/register" className="font-semibold text-navy underline decoration-gold underline-offset-4">
              Create your workspace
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

export default Login;
