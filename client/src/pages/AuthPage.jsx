import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Lock, User, ArrowRight, Chrome, Loader2 } from "lucide-react";
import { AuroraBackground } from "../components/ui/AuroraBackground";
import { useLocation, useNavigate } from "react-router-dom";

// Firebase
import { auth } from "../lib/firebase";
import {
  GoogleAuthProvider,
  signInWithPopup,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);

  // form state
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [isBusy, setIsBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const location = useLocation();
  const navigate = useNavigate();

  // Where to go after login
  const redirectTo = useMemo(() => {
    return location.state?.from || "/design";
  }, [location.state]);

  const humanizeFirebaseError = (err) => {
    const code = err?.code || "";
    if (code.includes("auth/invalid-email")) return "Invalid email address.";
    if (code.includes("auth/user-not-found")) return "No account found with this email.";
    if (code.includes("auth/wrong-password")) return "Incorrect password.";
    if (code.includes("auth/email-already-in-use")) return "This email is already registered.";
    if (code.includes("auth/weak-password")) return "Password is too weak (min 6 characters).";
    if (code.includes("auth/popup-closed-by-user")) return "Google sign-in popup closed.";
    if (code.includes("auth/popup-blocked")) return "Popup blocked by browser. Allow popups for this site.";
    if (code.includes("auth/cancelled-popup-request")) return "Popup request cancelled. Try again.";
    return err?.message || "Authentication failed.";
  };

  const handleEmailAuth = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setIsBusy(true);

    try {
      if (isLogin) {
        // Sign in
        await signInWithEmailAndPassword(auth, email.trim(), password);
      } else {
        // Register
        const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
        if (fullName.trim()) {
          await updateProfile(cred.user, { displayName: fullName.trim() });
        }
      }

      navigate(redirectTo, { replace: true });
    } catch (err) {
      setErrorMsg(humanizeFirebaseError(err));
    } finally {
      setIsBusy(false);
    }
  };

  const handleGoogle = async () => {
    setErrorMsg("");
    setIsBusy(true);

    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setErrorMsg(humanizeFirebaseError(err));
    } finally {
      setIsBusy(false);
    }
  };

  return (
    <AuroraBackground>
      <div className="w-full max-w-4xl grid md:grid-cols-2 shadow-2xl rounded-3xl overflow-hidden glass-panel border border-white/20 dark:border-white/5 bg-white/80 dark:bg-black/40 backdrop-blur-xl relative z-10 mx-4">
        {/* LEFT SIDE: Visual/Brand */}
        <div className="hidden md:flex flex-col justify-between p-12 bg-dark-900 relative overflow-hidden text-white">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=2080&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-overlay"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/90"></div>

          <div className="relative z-10">
            <h2 className="text-3xl font-serif font-bold text-gold-500">SmartFit.</h2>
            <p className="mt-2 text-gray-400 text-sm">Luxury Tailoring Reimagined.</p>
          </div>

          <div className="relative z-10">
            <h3 className="text-2xl font-serif mb-2">{isLogin ? "Welcome Back." : "Join the Elite."}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              {isLogin
                ? "Access your saved measurements and exclusive designs."
                : "Create your digital twin and start your bespoke journey today."}
            </p>

            <div className="mt-6 text-[11px] uppercase tracking-[0.25em] text-white/50">
              After login → <span className="text-white/80">{redirectTo}</span>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: Forms */}
        <div className="p-8 md:p-12 flex flex-col justify-center bg-white/50 dark:bg-black/50">
          {/* Toggle Switch */}
          <div className="flex bg-gray-100 dark:bg-dark-800 p-1 rounded-full mb-8 w-max mx-auto md:mx-0">
            <button
              onClick={() => {
                setIsLogin(true);
                setErrorMsg("");
              }}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                isLogin ? "bg-white dark:bg-gold-500 text-black shadow-md" : "text-gray-500 dark:text-gray-400"
              }`}
              type="button"
              disabled={isBusy}
            >
              Sign In
            </button>
            <button
              onClick={() => {
                setIsLogin(false);
                setErrorMsg("");
              }}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                !isLogin ? "bg-white dark:bg-gold-500 text-black shadow-md" : "text-gray-500 dark:text-gray-400"
              }`}
              type="button"
              disabled={isBusy}
            >
              Register
            </button>
          </div>

          <div className="mb-6">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              {isLogin ? "Sign In" : "Create Account"}
            </h2>
            <p className="text-gray-500 text-sm">Enter your details below to continue.</p>
          </div>

          {/* Error */}
          <AnimatePresence>
            {errorMsg && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="mb-5 rounded-xl border border-red-500/25 bg-red-500/10 px-4 py-3 text-sm text-red-600 dark:text-red-300"
              >
                {errorMsg}
              </motion.div>
            )}
          </AnimatePresence>

          <form className="space-y-5" onSubmit={handleEmailAuth}>
            <AnimatePresence mode="wait">
              {!isLogin && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-5 overflow-hidden"
                >
                  <div className="relative">
                    <User className="absolute left-4 top-3.5 text-gray-400" size={20} />
                    <input
                      type="text"
                      placeholder="Full Name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-gray-700 rounded-xl py-3 pl-12 pr-4 text-gray-900 dark:text-white focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-all"
                      disabled={isBusy}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="relative">
              <Mail className="absolute left-4 top-3.5 text-gray-400" size={20} />
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-gray-700 rounded-xl py-3 pl-12 pr-4 text-gray-900 dark:text-white focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-all"
                disabled={isBusy}
                required
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-4 top-3.5 text-gray-400" size={20} />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-gray-700 rounded-xl py-3 pl-12 pr-4 text-gray-900 dark:text-white focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-all"
                disabled={isBusy}
                required
              />
            </div>

            <button
              className="w-full bg-gold-500 hover:bg-gold-600 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-gold-500/20 transition-all flex items-center justify-center gap-2 group disabled:opacity-60"
              disabled={isBusy}
              type="submit"
            >
              {isBusy ? <Loader2 className="animate-spin" size={18} /> : null}
              {isLogin ? "Sign In" : "Create Account"}
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="mt-8">
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-transparent text-gray-500">Or continue with</span>
            </div>

            <div className="mt-4">
              <button
                onClick={handleGoogle}
                type="button"
                disabled={isBusy}
                className="w-full flex items-center justify-center gap-2 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-dark-800 transition-colors text-gray-700 dark:text-gray-300 font-medium disabled:opacity-60"
              >
                <Chrome size={20} /> Continue with Google
              </button>
            </div>

            <div className="mt-6 text-[11px] text-gray-500">
              Tip: enable <b>Email/Password</b> and <b>Google</b> in Firebase Auth, and add <b>localhost</b> in authorized domains.
            </div>
          </div>
        </div>
      </div>
    </AuroraBackground>
  );
}