"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/auth";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Mock login — replace with authService.login() when backend is ready
      if (!email || !password) {
        throw new Error("Please fill in all fields");
      }

      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 500));

      // Mock user data
      const userData = {
        id: 1,
        username: email.split("@")[0],
        email: email,
        avatar_url: null,
      };
      const token = "mock-jwt-token-" + Date.now();

      login(userData, token);
      router.push("/");
    } catch (err) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[70vh] items-center justify-center">
      <div className="w-full max-w-sm rounded-xl border border-[#e5e5e5] bg-white p-8">
        {/* Logo */}
        <div className="mb-6 flex flex-col items-center">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#cc0000]">
            <svg viewBox="0 0 24 24" fill="white" className="h-6 w-6">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
          <h1 className="text-xl font-bold text-[#0f0f0f]">Sign in</h1>
          <p className="mt-1 text-sm text-[#606060]">
            to continue to ViewTube
          </p>
        </div>

        {error && (
          <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-[#cc0000]">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="mb-1.5 block text-sm font-medium text-[#0f0f0f]">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-lg border border-[#e5e5e5] px-3 py-2.5 text-sm text-[#0f0f0f] outline-none focus:border-[#065fd4]"
              required
              id="login-email"
            />
          </div>

          <div className="mb-6">
            <label className="mb-1.5 block text-sm font-medium text-[#0f0f0f]">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full rounded-lg border border-[#e5e5e5] px-3 py-2.5 text-sm text-[#0f0f0f] outline-none focus:border-[#065fd4]"
              required
              id="login-password"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#065fd4] py-2.5 text-sm font-medium text-white hover:bg-[#0556bf] disabled:opacity-50"
            id="login-submit"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[#606060]">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="font-medium text-[#065fd4] hover:underline"
          >
            Create account
          </Link>
        </p>
      </div>
    </div>
  );
}
