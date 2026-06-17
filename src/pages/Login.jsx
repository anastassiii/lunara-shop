import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Loader2, Mail, Lock } from "lucide-react";
import GoogleIcon from "@/components/GoogleIcon";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Invalid email or password");
      }

      const data = await res.json();

      // сохраняем токен (если backend его возвращает)
      if (data.token) {
        localStorage.setItem("token", data.token);
      }

      window.location.href = "/";
    } catch (err) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    // backend должен редиректить на Google OAuth
    window.location.href = "/api/auth/google";
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left image */}
      <div className="hidden lg:block lg:w-1/2 relative overflow-hidden">
        <img
          src="https://media.base44.com/images/public/6a229b3707556cfb8bfdadee/c1d562a76_generated_da62a3ff.png"
          alt="Jewelry"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20" />
        <Link
          to="/"
          className="absolute top-8 left-8 font-display text-3xl tracking-wider text-white"
        >
          LUNARA
        </Link>
      </div>

      {/* Right form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-8 py-16">
        <div className="w-full max-w-sm">
          <Link
            to="/"
            className="lg:hidden font-display text-2xl tracking-wider block mb-12 text-center"
          >
            LUNARA
          </Link>

          <span className="text-[11px] uppercase tracking-[0.25em] text-accent block mb-3">
            Welcome Back
          </span>

          <h1 className="font-display text-3xl md:text-4xl tracking-wide mb-8">
            Sign In
          </h1>

          {/* Google login */}
          <button
            onClick={handleGoogleLogin}
            className="w-full flex items-center justify-center gap-3 border border-border px-6 py-3.5 text-sm hover:border-foreground/40 transition-colors mb-6"
          >
            <GoogleIcon className="w-4 h-4" />
            Continue with Google
          </button>

          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-3 text-muted-foreground tracking-[0.1em]">
                or
              </span>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="mb-5 p-3 border border-destructive/30 bg-destructive/5 text-destructive text-sm">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="text-[11px] uppercase tracking-[0.15em] text-muted-foreground block mb-2">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="w-full border border-border bg-transparent pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-foreground transition-colors"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-[11px] uppercase tracking-[0.15em] text-muted-foreground">
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-[11px] text-muted-foreground hover:text-foreground transition-colors"
                >
                  Forgot?
                </Link>
              </div>

              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full border border-border bg-transparent pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-foreground transition-colors"
                />
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-foreground text-background py-3.5 text-[11px] uppercase tracking-[0.2em] hover:bg-accent hover:text-accent-foreground transition-all duration-300 disabled:opacity-60 flex items-center justify-center gap-2 mt-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          {/* Register */}
          <p className="text-sm text-muted-foreground text-center mt-8">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="text-foreground underline underline-offset-4 hover:text-accent transition-colors"
            >
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}