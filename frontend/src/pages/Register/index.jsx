import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiEye, FiEyeOff } from "react-icons/fi";
import AuthLayout from "@/components/auth/AuthLayout";
import AuthCard from "@/components/auth/AuthCard";
import { useAuthStore } from "@/store/authStore";
import { toast } from "@/store/toastStore";
import LoadingSpinner from "@/components/ui/LoadingSpinner";

const inputClass =
  "w-full bg-zinc-800/60 border border-zinc-700 focus:border-blue-500 text-white placeholder:text-zinc-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500/50 transition-colors";

const labelClass = "block text-sm font-medium text-zinc-300 mb-1.5";

const Register = () => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const register = useAuthStore((s) => s.register);
  const loading = useAuthStore((s) => s.loading);
  const navigate = useNavigate();

  const set = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirm) {
      toast.error("Passwords do not match");
      return;
    }

    const result = await register({
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      username: form.username.trim().toLowerCase(),
      email: form.email.trim().toLowerCase(),
      password: form.password,
    });

    if (result.success) {
      toast.success("Account created! Please sign in.");
      navigate("/login");
    } else {
      toast.error(result.message ?? "Registration failed");
    }
  };

  return (
    <AuthLayout>
      <div className="w-full max-w-107.5 grid grid-cols-1 items-center justify-center">
        <AuthCard>
          <h1 className="text-white text-lg font-bold text-center mb-5 leading-snug tracking-tight">Create your DevSphere account</h1>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {/* Name row */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="reg-firstName" className={labelClass}>
                  First name
                </label>
                <input
                  id="reg-firstName"
                  type="text"
                  value={form.firstName}
                  onChange={set("firstName")}
                  placeholder="John"
                  required
                  autoComplete="given-name"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="reg-lastName" className={labelClass}>
                  Last name
                </label>
                <input
                  id="reg-lastName"
                  type="text"
                  value={form.lastName}
                  onChange={set("lastName")}
                  placeholder="Doe"
                  required
                  autoComplete="family-name"
                  className={inputClass}
                />
              </div>
            </div>

            {/* Username */}
            <div>
              <label htmlFor="reg-username" className={labelClass}>
                Username
              </label>
              <input
                id="reg-username"
                type="text"
                value={form.username}
                onChange={set("username")}
                placeholder="johndoe"
                required
                autoComplete="username"
                className={inputClass}
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="reg-email" className={labelClass}>
                Email address
              </label>
              <input
                id="reg-email"
                type="email"
                value={form.email}
                onChange={set("email")}
                placeholder="you@example.com"
                required
                autoComplete="email"
                className={inputClass}
              />
            </div>

            {/* Password */}
            <div>
              <label htmlFor="reg-password" className={labelClass}>
                Password
              </label>
              <div className="relative">
                <input
                  id="reg-password"
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={set("password")}
                  placeholder="••••••••"
                  required
                  autoComplete="new-password"
                  className={`${inputClass} pr-11`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-200 transition-colors focus:outline-none"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label htmlFor="reg-confirm" className={labelClass}>
                Confirm password
              </label>
              <div className="relative">
                <input
                  id="reg-confirm"
                  type={showConfirm ? "text" : "password"}
                  value={form.confirm}
                  onChange={set("confirm")}
                  placeholder="••••••••"
                  required
                  autoComplete="new-password"
                  className={`${inputClass} pr-11`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-200 transition-colors focus:outline-none"
                  aria-label={showConfirm ? "Hide password" : "Show password"}
                >
                  {showConfirm ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 text-sm"
            >
              {loading ? <LoadingSpinner size="sm" label="Creating account…" /> : "Create account"}
            </button>

            <p className="text-center text-sm text-zinc-400">
              Already have an account?{" "}
              <Link to="/login" className="text-blue-400 hover:text-blue-300 font-medium transition-colors">
                Sign in
              </Link>
            </p>
          </form>
        </AuthCard>
      </div>
    </AuthLayout>
  );
};

export default Register;
