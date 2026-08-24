"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cookie } from "lucide-react";

export function CookieBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const consent = localStorage.getItem("tonic-cookie-consent");
    if (!consent) setShow(true);
  }, []);
  const dismiss = () => { localStorage.setItem("tonic-cookie-consent", "necessary-only"); setShow(false); };
  return (
    <AnimatePresence>
      {show && (
        <motion.div initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 100, opacity: 0 }} transition={{ type: "spring", damping: 25, stiffness: 300 }} className="fixed bottom-4 left-4 right-4 z-[90] max-w-2xl mx-auto">
          <div className="glass-panel rounded-[var(--radius-lg)] p-5 shadow-xl border border-[var(--border)] flex items-start gap-4">
            <Cookie className="text-[var(--accent)] flex-shrink-0 mt-0.5" size={22} />
            <div className="flex-1">
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">We use necessary cookies to keep your cart and browsing session working. No tracking or analytics cookies are used at this time. See our <a href="/cookie-policy" className="link-underline text-[var(--accent)]">Cookie Policy</a>.</p>
              <button onClick={dismiss} className="btn-primary mt-3 text-sm py-2 px-5">Got it</button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}