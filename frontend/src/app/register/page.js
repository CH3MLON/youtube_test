"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/auth";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);

    try {
      // Mock registration — replace with authService.register() when backend is ready
      await new Promise((resolve) => setTimeout(resolve, 500));

      const userData = {
        id: Date.now(),
        username: formData.username,
        email: formData.email,
        avatar_url: null,
      };
      const token = "mock-jwt-token-" + Date.now();

      login(userData, token);
      router.push("/");
    } catch (err) {
      setError(err.message || "Registration failed");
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
          <h1 className="text-xl font-bold text-[#0f0f0f]">Create account</h1>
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
              Username
            </label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Choose a username"
              className="w-full rounded-lg border border-[#e5e5e5] px-3 py-2.5 text-sm text-[#0f0f0f] outline-none focus:border-[#065fd4]"
              required
              id="register-username"
            />
          </div>

          <div className="mb-4">
            <label className="mb-1.5 block text-sm font-medium text-[#0f0f0f]">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full rounded-lg border border-[#e5e5e5] px-3 py-2.5 text-sm text-[#0f0f0f] outline-none focus:border-[#065fd4]"
              required
              id="register-email"
            />
          </div>

          <div className="mb-4">
            <label className="mb-1.5 block text-sm font-medium text-[#0f0f0f]">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="At least 6 characters"
              className="w-full rounded-lg border border-[#e5e5e5] px-3 py-2.5 text-sm text-[#0f0f0f] outline-none focus:border-[#065fd4]"
              required
              id="register-password"
            />
          </div>

          <div className="mb-6">
            <label className="mb-1.5 block text-sm font-medium text-[#0f0f0f]">
              Confirm Password
            </label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Re-enter password"
              className="w-full rounded-lg border border-[#e5e5e5] px-3 py-2.5 text-sm text-[#0f0f0f] outline-none focus:border-[#065fd4]"
              required
              id="register-confirm-password"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#065fd4] py-2.5 text-sm font-medium text-white hover:bg-[#0556bf] disabled:opacity-50"
            id="register-submit"
          >
            {loading ? "Creating account..." : "Create account"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[#606060]">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-medium text-[#065fd4] hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
