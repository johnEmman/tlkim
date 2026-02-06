"use client";
import { useState } from "react";

export default function LoginPage() {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    setError("");
    setIsLoading(true);

    if (!formData.username || !formData.password) {
      setError("Error: Please fill in all fields");
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      // Check if response is JSON
      const contentType = response.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        // API not ready, use demo login
        throw new Error("API_NOT_READY");
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("userRole", data.role);

      if (data.role === "admin") {
        window.location.href = "/admin/dashboard";
      } else if (data.role === "promotor") {
        window.location.href = "/promotor/announcement";
      }
    } catch (err) {
      // Demo mode login (remove when backend is ready)
      if (
        err instanceof Error &&
        (err.message === "API_NOT_READY" ||
          err.message.includes("Unexpected token"))
      ) {
        console.log("API not ready, using demo login");

        // Check demo credentials
        if (formData.username === "admin" && formData.password === "admin123") {
          localStorage.setItem("token", "demo-admin-token");
          localStorage.setItem("userRole", "admin");
          window.location.href = "/admin/dashboard";
          return;
        } else if (
          formData.username === "promotor" &&
          formData.password === "promo123"
        ) {
          localStorage.setItem("token", "demo-promotor-token");
          localStorage.setItem("userRole", "promotor");
          window.location.href = "/promotor/announcement";
          return;
        } else {
          setError("Error: Invalid credentials");
          setIsLoading(false);
          return;
        }
      }

      setError(
        "Error: " +
          ((err instanceof Error ? err.message : String(err)) ||
            "Invalid credentials"),
      );
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    if (error) setError("");
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSubmit();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-sm">
        {/* Card */}
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-8">
          {/* Header */}
          <div className="mb-8 text-center">
            <h1 className="text-2xl font-semibold text-gray-900">
              Team Leader System
            </h1>
            <p className="text-sm text-gray-500 mt-1">Sign in to continue</p>
          </div>

          {/* Error */}
          {error && (
            <div className="mb-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </div>
          )}

          {/* Form */}
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Username
              </label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                onKeyPress={handleKeyPress}
                disabled={isLoading}
                placeholder="Enter your username"
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900
              focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-gray-900
              disabled:bg-gray-100"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                onKeyPress={handleKeyPress}
                disabled={isLoading}
                placeholder="••••••••"
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900
              focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-gray-900
              disabled:bg-gray-100"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 space-y-3">
            <button
              onClick={handleSubmit}
              disabled={isLoading}
              className="w-full rounded-md bg-gray-900 px-4 py-2.5 text-sm font-medium text-white
            hover:bg-gray-800 transition
            disabled:opacity-60"
            >
              {isLoading ? "Signing in…" : "Sign in"}
            </button>

            <button
              onClick={() => setFormData({ username: "", password: "" })}
              disabled={isLoading}
              className="w-full rounded-md border border-gray-300 px-4 py-2.5 text-sm text-gray-700
            hover:bg-gray-50 transition
            disabled:opacity-60"
            >
              Clear
            </button>
          </div>

          {/* Demo Info */}
          <div className="mt-6 border-t border-gray-200 pt-4 text-xs text-gray-500 space-y-1">
            <div>
              Demo Admin: <span className="font-medium">admin / admin123</span>
            </div>
            <div>
              Demo Promotor:{" "}
              <span className="font-medium">promotor / promo123</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 text-center text-xs text-gray-400">
          Version 1.0
        </div>
      </div>
    </div>
  );
}
