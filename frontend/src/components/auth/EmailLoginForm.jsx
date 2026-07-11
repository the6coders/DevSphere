import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { useAuthStore } from "@/store/authStore";
import { toast } from "@/store/toastStore";
import LoadingSpinner from "@/components/ui/LoadingSpinner";

const EmailLoginForm = () => {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const login   = useAuthStore((s) => s.login);
  const loading = useAuthStore((s) => s.loading);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    // route identifier to the correct field based on whether it contains @
    const isEmail = identifier.includes("@");
    const result = await login({
      ...(isEmail ? { email: identifier } : { username: identifier }),
      password,
    });
    if (result.success) {
      toast.success("Logged in successfully");
      navigate("/");
    } else {
      toast.error(result.message ?? "Login failed");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-5 space-y-4"
      noValidate
      aria-label="Email sign in form"
    >
      {/* Email */}
      <div>
        <label
          htmlFor="auth-email"
          className="block text-sm font-medium text-zinc-300 mb-1.5"
        >
          login with Email or Username
        </label>
        <input
          id="auth-identifier"
          type="text"
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          placeholder="you@example.com or username"
          autoComplete="username"
          required
          className="w-full bg-zinc-800/60 border border-zinc-700 focus:border-blue-500 text-white placeholder:text-zinc-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500/50 transition-colors"
        />
      </div>

      {/* Password */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label
            htmlFor="auth-password"
            className="block text-sm font-medium text-zinc-300"
          >
            Password
          </label>
        </div>
        <div className="relative">
          <input
            id="auth-password"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            autoComplete="current-password"
            required
            className="w-full bg-zinc-800/60 border border-zinc-700 focus:border-blue-500 text-white placeholder:text-zinc-500 rounded-xl px-4 py-3 pr-11 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500/50 transition-colors"
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-200 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? (
              <FiEyeOff className="text-base" />
            ) : (
              <FiEye className="text-base" />
            )}
          </button>
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#161c27] text-sm"
      >
        {loading ? <LoadingSpinner size="sm" label="Signing in…" /> : "Sign In"}
      </button>

      {/* Register link */}
      <p className="text-center text-sm text-zinc-400">
        Don&apos;t have an account?{" "}
        <Link
          to="/register"
          className="text-blue-400 hover:text-blue-300 font-medium transition-colors focus:outline-none focus-visible:underline"
        >
          Create one for free
        </Link>
      </p>
    </form>
  );
};

export default EmailLoginForm;

//   return (
//     <form
//       onSubmit={handleSubmit}
//       className="mt-5 space-y-4"
//       noValidate
//       aria-label="Email sign in form"
//     >
//       {/* Email */}
//       <div>
//         <label
//           htmlFor="auth-email"
//           className="block text-sm font-medium text-zinc-300 mb-1.5"
//         >
//           Email address
//         </label>
//         <input
//           id="auth-email"
//           type="email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           placeholder="you@example.com"
//           autoComplete="email"
//           required
//           className="w-full bg-zinc-800/60 border border-zinc-700 focus:border-blue-500 text-white placeholder:text-zinc-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500/50 transition-colors"
//         />
//       </div>

//       {/* Password */}
//       <div>
//         <div className="flex items-center justify-between mb-1.5">
//           <label
//             htmlFor="auth-password"
//             className="block text-sm font-medium text-zinc-300"
//           >
//             Password
//           </label>
//           <Link
//             to="/forgot-password"
//             className="text-xs text-blue-400 hover:text-blue-300 transition-colors focus:outline-none focus-visible:underline"
//           >
//             Forgot password?
//           </Link>
//         </div>
//         <div className="relative">
//           <input
//             id="auth-password"
//             type={showPassword ? "text" : "password"}
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             placeholder="••••••••"
//             autoComplete="current-password"
//             required
//             className="w-full bg-zinc-800/60 border border-zinc-700 focus:border-blue-500 text-white placeholder:text-zinc-500 rounded-xl px-4 py-3 pr-11 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500/50 transition-colors"
//           />
//           <button
//             type="button"
//             onClick={() => setShowPassword((v) => !v)}
//             className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-200 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
//             aria-label={showPassword ? "Hide password" : "Show password"}
//           >
//             {showPassword ? (
//               <FiEyeOff className="text-base" />
//             ) : (
//               <FiEye className="text-base" />
//             )}
//           </button>
//         </div>
//       </div>

//       {/* Remember me */}
//       <div className="flex items-center gap-2.5">
//         <input
//           id="auth-remember"
//           type="checkbox"
//           checked={rememberMe}
//           onChange={(e) => setRememberMe(e.target.checked)}
//           className="w-4 h-4 rounded border-zinc-600 bg-zinc-800 text-blue-600 focus:ring-2 focus:ring-blue-500 focus:ring-offset-0 cursor-pointer accent-blue-600"
//         />
//         <label
//           htmlFor="auth-remember"
//           className="text-sm text-zinc-400 cursor-pointer select-none"
//         >
//           Keep me signed in
//         </label>
//       </div>

//       {/* Submit */}
//       <button
//         type="submit"
//         className="w-full bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#161c27] text-sm"
//       >
//         Sign In
//       </button>

//       {/* Register link */}
//       <p className="text-center text-sm text-zinc-400">
//         Don&apos;t have an account?{" "}
//         <Link
//           to="/register"
//           className="text-blue-400 hover:text-blue-300 font-medium transition-colors focus:outline-none focus-visible:underline"
//         >
//           Create one for free
//         </Link>
//       </p>
//     </form>
//   );
// };

// export default EmailLoginForm;
