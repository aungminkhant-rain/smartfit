// src/components/Navbar.jsx
import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useTheme } from "./ThemeProvider";
import {
  Sun,
  Moon,
  Menu,
  X,
  ShoppingBag,
  Layout,
  Ruler,
  Scissors,
  Info,
  User,
  LogOut,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const { user, loading, logout } = useAuth();
  const { count } = useCart();

  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Design Studio", path: "/design", icon: <Layout size={16} /> },
    { name: "Measurement", path: "/measure", icon: <Ruler size={16} /> },
    { name: "Fit Lab", path: "/fit-lab", icon: <Scissors size={16} /> },
    { name: "About", path: "/about", icon: <Info size={16} /> },
    { name: "Your Cart", path: "/cart", icon: <ShoppingBag size={16} /> },
  ];

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  const handleLogout = async () => {
    await logout();
    setIsOpen(false);
  };

  const goAuth = () => {
    setIsOpen(false);
    navigate("/auth", { state: { from: location.pathname } });
  };

  return (
    <nav className="fixed w-full z-50 top-0 start-0 border-b border-black/10 dark:border-white/10 bg-white/50 dark:bg-white/5 backdrop-blur-md">
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-3 rtl:space-x-reverse group">
          <span className="self-center text-2xl font-serif font-bold whitespace-nowrap text-[#1a1210] dark:text-white group-hover:text-gold-500 transition-colors">
            SmartFit<span className="text-gold-500">.</span>
          </span>
        </Link>

        {/* Right Side */}
        <div className="flex md:order-2 items-center gap-3">
          {/* Cart */}
          <Link
            to="/cart"
            className="relative p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors group"
          >
            <ShoppingBag
              size={20}
              className={`transition-colors ${
                location.pathname === "/cart"
                  ? "text-gold-500"
                  : "text-[#1a1210]/70 dark:text-white/80 group-hover:text-gold-500"
              }`}
            />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 min-w-4 h-4 px-1 bg-gold-500 text-white text-[10px] font-black rounded-full flex items-center justify-center">
                {count}
              </span>
            )}
          </Link>

          {/* Theme */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun size={20} className="text-gold-300" />
            ) : (
              <Moon size={20} className="text-[#1a1210]/70" />
            )}
          </button>

          {/* Auth area (desktop) */}
          {!loading && (
            <>
              {!user ? (
                <button
                  type="button"
                  onClick={goAuth}
                  className="hidden md:block text-white bg-gold-500 hover:bg-gold-600 font-bold rounded-full text-xs px-6 py-2.5 text-center transition-all shadow-lg shadow-gold-500/20 uppercase tracking-widest"
                >
                  Sign In
                </button>
              ) : (
                <div className="hidden md:flex items-center gap-2">
                  <div className="flex items-center gap-2 rounded-full px-4 py-2 bg-black/5 dark:bg-white/10 border border-black/10 dark:border-white/10">
                    <User size={16} className="text-gold-500" />
                    <span className="text-[11px] font-black uppercase tracking-widest text-[#1a1210]/70 dark:text-white/80 max-w-[170px] truncate">
                      {user.displayName || user.email}
                    </span>
                  </div>

                  <button
                    onClick={handleLogout}
                    className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                    title="Sign out"
                    aria-label="Sign out"
                  >
                    <LogOut size={18} className="text-[#1a1210]/70 dark:text-white/80 hover:text-red-500 transition-colors" />
                  </button>
                </div>
              )}
            </>
          )}

          {/* Mobile */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm rounded-lg md:hidden hover:bg-black/5 dark:hover:bg-white/10 text-[#1a1210]/70 dark:text-white/80"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Desktop Links */}
        <div className="items-center justify-between hidden w-full md:flex md:w-auto md:order-1">
          <ul className="flex flex-col p-4 md:p-0 mt-4 font-bold text-[11px] uppercase tracking-[0.15em] border border-black/10 rounded-2xl md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 dark:border-white/10">
            {navLinks
              .filter((l) => l.path !== "/cart")
              .map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className={`flex items-center gap-2 py-2 px-3 rounded md:bg-transparent md:p-0 transition-colors ${
                      location.pathname === link.path
                        ? "text-gold-500"
                        : "text-[#1a1210] dark:text-white md:hover:text-gold-500"
                    }`}
                  >
                    {link.icon && (
                      <span className={location.pathname === link.path ? "text-gold-500" : "text-gold-500/50"}>
                        {link.icon}
                      </span>
                    )}
                    {link.name}
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white/80 dark:bg-dark-900 border-t border-black/10 dark:border-white/10 overflow-hidden backdrop-blur"
          >
            <ul className="flex flex-col p-4 space-y-2 font-bold text-xs uppercase tracking-widest">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center gap-3 py-3 px-4 rounded-2xl transition-all ${
                      location.pathname === link.path
                        ? "bg-gold-500/10 text-gold-600"
                        : "text-[#1a1210] dark:text-white hover:bg-gold-500/10 hover:text-gold-600"
                    }`}
                  >
                    {link.icon} {link.name}
                  </Link>
                </li>
              ))}

              {!loading && (
                <>
                  {!user ? (
                    <button
                      onClick={goAuth}
                      className="w-full mt-2 text-white bg-gold-500 hover:bg-gold-600 font-bold rounded-2xl text-xs px-6 py-3 transition-all uppercase tracking-widest"
                    >
                      Sign In
                    </button>
                  ) : (
                    <div className="mt-2 rounded-2xl border border-black/10 dark:border-white/10 bg-white/50 dark:bg-white/5 p-4">
                      <div className="flex items-center gap-2">
                        <User size={16} className="text-gold-500" />
                        <div className="text-[11px] font-black uppercase tracking-widest text-[#1a1210]/70 dark:text-white/80 truncate">
                          {user.displayName || user.email}
                        </div>
                      </div>

                      <button
                        onClick={handleLogout}
                        className="mt-4 w-full flex items-center justify-center gap-2 rounded-2xl bg-black/5 dark:bg-white/10 hover:bg-red-500/10 text-red-600 dark:text-red-300 py-3 transition-all"
                      >
                        <LogOut size={16} />
                        Sign Out
                      </button>
                    </div>
                  )}
                </>
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}