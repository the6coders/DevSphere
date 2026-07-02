import { useState } from "react";
import { FiMail, FiLoader, FiUser, FiEyeOff, FiEye } from "react-icons/fi";
import { useAuthStore } from "../store/authStore";

export default function AuthForm() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const { register, login, loading, error } = useAuthStore();
  const [successMessage, setSuccessMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMessage("");
    if (isLogin) {
      const result = await login(formData.email, formData.password);
      if (result.success) {
        setSuccessMessage(`Welcome Back, ${result.data.name}! Login successful!`);
        setFormData({ name: "", email: "", password: "" }); // clear form
      }
    } else {
      const result = await register(formData.name, formData.email, formData.password);
      if (result.success) {
        setSuccessMessage("Registration successful! Please log in.");
        setIsLogin(true); // switch to login mode after successful registration
        setFormData({ name: "", email: "", password: "" }); // clear form
      }
    }
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center px-4 overflow-hidden">
      {/* Background Video */}
      <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover">
        <source src="https://res.cloudinary.com/dovv3iqfp/video/upload/v1779704414/samples/dance-2.mp4" type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Form Card */}
      <div
        className="relative z-10 w-full max-w-md p-8 rounded-[30px] border border-white/30 bg-white/10 backdrop-blur-xl shadow-2xl">
        {/* Heading */}
        <div className="mb-8">
          <h1 className="sm:text-xl md:text-3xl font-bold text-blue-500 text-center italic mb-2">
            {isLogin ? "Login to Your Account" : "Signup"}
          </h1>

          <p className="text-white/80 text-center">
            {isLogin ? "Welcome back please login to your account" : "Create your account to get started"}
          </p>
        </div>

        {/* Success */}
        {successMessage && (
          <div className="mb-4 p-3 rounded-xl text-center bg-green-500/20 border border-green-400/30 text-green-100">{successMessage}</div>
        )}

        {/* Error */}
        {error && <div className="mb-4 p-3 rounded-xl text-center bg-red-500/20 border border-red-400/30 text-red-100">{error}</div>}


         {/* Form */}

        <form onSubmit={handleSubmit} className="space-y-5">
          {!isLogin && (
            <div className="relative">
              <input type="text" name="name" placeholder="Full Name" value={formData.name} required onChange={handleChange} 
                className="w-full bg-transparent border border-white/30 rounded-2xl px-4 py-3 pr-12 text-white placeholder-white/60
              focus:outline-none focus:ring-2 focus:ring-white/20"/>
              
              <FiUser
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 text-xl"/>
            </div>
          )}

          <div className="relative">
            <input type="email" name="email" placeholder="rufis@example.com" value={formData.email} required onChange={handleChange} 
              className="w-full bg-transparent border border-white/30 rounded-2xl px-4 py-3 pr-12 text-white placeholder-white/60
            focus:outline-none focus:ring-2 focus:ring-white/20"/>

            <FiMail
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 text-xl"/>
          </div>

          <div className="relative">
            <input type={showPassword ? "text" : "password"} name="password" placeholder="Password" value={formData.password} required onChange={handleChange} 
                      className="w-full bg-transparent border border-white/30 rounded-2xl px-4 py-3 pr-12
            text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/20"/>

            {showPassword ? (
              <FiEyeOff
                onClick={() => setShowPassword(false)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 text-xl cursor-pointer"/>
            ) : (
              <FiEye
                onClick={() => setShowPassword(true)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 text-xl cursor-pointer"/>
            )}
          </div>

          {isLogin && (
            <div className="flex items-center gap-2 text-white text-sm">
              <input type="checkbox" className="accent-green-500" />
              <span>Remember me</span>
            </div>
          )}

            {/* Submit Button */}
          <button
            type="submit" disabled={loading}
            className="w-full py-3 rounded-2xl bg-blue-500/40 border border-white/20 backdrop-blur-xl text-white font-semibold
                        text-lg hover:bg-blue-600/30 transition-all duration-300 disabled:opacity-70">
            {loading ? (
              <div className="flex justify-center">
                <FiLoader className="animate-spin text-2xl" />
              </div>
            ) : isLogin ? ("Login") : ("Signup")}
          </button>

          <div className="text-center pt-2">
            <button type="button" onClick={() => setIsLogin(!isLogin)}
              className="text-white hover:underline hover:text-blue-300/80 transition-all duration-300">
              {isLogin ? "Don't have an account? Signup" : "Already have an account? Login"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
