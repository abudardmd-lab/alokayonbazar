import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { Lock, Mail, Smartphone, ArrowRight, Facebook, Chrome, Eye, EyeOff } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { Button } from "../components/ui/Button";

export const Login: React.FC = () => {
  const [method, setMethod] = useState<"mobile" | "email">("email");
  const [identifier, setIdentifier] = useState(""); // Email or Phone
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  
  const [rememberMe, setRememberMe] = useState(false);
  
  const { login, loginWithGoogle, loginWithFacebook, allUsers } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (method === "mobile") {
        if (identifier.length < 11) {
          setError("Please enter a valid mobile number");
          setLoading(false);
          return;
        }
        if (!password) {
          setError("Password is required");
          setLoading(false);
          return;
        }

        // Simulate mobile login
        const mobileEmail = `mobile-${identifier}@alokayon.com`;
        
        const success = await login(mobileEmail, password, rememberMe); 
        if (success) {
           navigate("/");
        } else {
           setError("Invalid mobile number or password.");
        }
      } else {
        // Email login with password
        if (!identifier.endsWith("@gmail.com")) {
          setError("Only @gmail.com addresses are allowed.");
          setLoading(false);
          return;
        }
        if (!password) {
          setError("Password is required");
          setLoading(false);
          return;
        }

        const success = await login(identifier, password, rememberMe);
        if (success) {
          const user = allUsers.find(u => u.email === identifier);
          if (user?.role === "admin" || user?.role === "seller" || user?.role === "moderator") {
            navigate("/admin/dashboard");
          } else {
            navigate("/");
          }
        } else {
          setError("Invalid email or password.");
        }
      }
    } catch (err) {
      setError("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full space-y-8 bg-white p-10 rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border border-slate-100"
      >
        <div className="text-center">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center text-white font-bold text-2xl">
              A
            </div>
            <span className="text-2xl font-bold text-slate-900">Alokayon Bazar</span>
          </Link>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Welcome Back</h2>
          <p className="mt-2 text-sm text-slate-500 font-medium">
            Sign in to your account to continue shopping
          </p>
        </div>

        {/* Social Login */}
        <div className="grid grid-cols-2 gap-4">
          <button 
            type="button"
            className="flex items-center justify-center gap-3 py-3 border border-slate-200 rounded-2xl hover:bg-slate-50 transition-all text-sm font-bold text-slate-700 hover:border-orange-200"
            onClick={async () => {
              const success = await loginWithGoogle();
              if (success) navigate("/");
            }}
          >
            <Chrome className="w-5 h-5 text-red-500" /> Google
          </button>
          <button 
            type="button"
            className="flex items-center justify-center gap-3 py-3 border border-slate-200 rounded-2xl hover:bg-slate-50 transition-all text-sm font-bold text-slate-700 hover:border-orange-200"
            onClick={async () => {
              const success = await loginWithFacebook();
              if (success) navigate("/");
            }}
          >
            <Facebook className="w-5 h-5 text-blue-600" /> Facebook
          </button>
        </div>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-100"></div>
          </div>
          <div className="relative flex justify-center text-xs uppercase tracking-widest font-bold">
            <span className="px-4 bg-white text-slate-400">Or continue with</span>
          </div>
        </div>

        {/* Method Toggle */}
        <div className="flex p-1.5 bg-slate-100 rounded-2xl">
          <button
            onClick={() => { setMethod("email"); setError(""); setIdentifier(""); setPassword(""); }}
            className={`flex-1 py-2.5 text-sm font-bold rounded-xl transition-all ${
              method === "email"
                ? "bg-white text-orange-600 shadow-sm"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            Email
          </button>
          <button
            onClick={() => { setMethod("mobile"); setError(""); setIdentifier(""); setPassword(""); }}
            className={`flex-1 py-2.5 text-sm font-bold rounded-xl transition-all ${
              method === "mobile"
                ? "bg-white text-orange-600 shadow-sm"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            Mobile
          </button>
        </div>

        <form className="space-y-5" onSubmit={handleLogin}>
          {error && (
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-red-50 text-red-500 text-xs font-bold p-4 rounded-2xl text-center border border-red-100"
            >
              {error}
            </motion.div>
          )}
          
          <div className="space-y-4">
            {method === "mobile" ? (
              <>
                <div className="relative group">
                  <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-orange-500 transition-colors" />
                  <input
                    type="tel"
                    required
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
                    placeholder="Phone Number (017xxxxxxxx)"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                  />
                </div>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-orange-500 transition-colors" />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    className="w-full pl-12 pr-12 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-orange-500 transition-colors" />
                  <input
                    type="email"
                    required
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
                    placeholder="Email Address (@gmail.com)"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                  />
                </div>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-orange-500 transition-colors" />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    className="w-full pl-12 pr-12 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </>
            )}
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                className="h-4 w-4 text-orange-600 border-slate-300 rounded focus:ring-orange-500"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <span className="ml-2 text-sm text-slate-500 font-medium">Remember me</span>
            </label>
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-orange-500 hover:bg-orange-600 text-white font-black rounded-2xl shadow-xl shadow-orange-500/30 transition-all transform active:scale-[0.98] disabled:opacity-50"
          >
            {loading ? "Processing..." : "Login"}
          </Button>
        </form>

        <div className="text-center">
          <p className="text-sm text-slate-500 font-medium">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="font-black text-orange-600 hover:text-orange-700"
            >
              Create Account
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};
