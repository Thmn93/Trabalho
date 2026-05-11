import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, XCircle, AlertTriangle, X } from "lucide-react";
import { useState, useEffect, createContext, useContext, useCallback } from "react";

const ToastContext = createContext(null);

const icons = {
  success: <CheckCircle size={18} color="#00ff41" />,
  error: <XCircle size={18} color="#ff006e" />,
  warning: <AlertTriangle size={18} color="#ffaa00" />,
};

const colors = {
  success: "#00ff41",
  error: "#ff006e",
  warning: "#ffaa00",
};

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 4000);
  }, []);

  const remove = (id) => setToasts((prev) => prev.filter((t) => t.id !== id));

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <div style={{ position: "fixed", top: 24, right: 24, zIndex: 9999, display: "flex", flexDirection: "column", gap: 10 }}>
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, x: 60, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 60, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              style={{
                background: "linear-gradient(135deg, rgba(10, 14, 39, 0.95), rgba(26, 31, 58, 0.85))",
                border: `2px solid ${colors[t.type]}`,
                borderLeft: `3px solid ${colors[t.type]}`,
                borderRadius: 6,
                padding: "12px 16px",
                display: "flex",
                alignItems: "center",
                gap: 10,
                minWidth: 280,
                maxWidth: 380,
                boxShadow: `0 0 30px rgba(0,0,0,0.6), 0 0 20px ${colors[t.type]}40`,
                fontFamily: '"Roboto Mono", monospace',
              }}
            >
              {icons[t.type]}
              <span style={{ flex: 1, fontSize: 13, color: "#00d9ff", fontWeight: 600, letterSpacing: "0.5px" }}>{t.message}</span>
              <button
                onClick={() => remove(t.id)}
                style={{ background: "none", border: "none", cursor: "pointer", color: "#00ff41", padding: 2, transition: "all 0.3s" }}
                onMouseEnter={(e) => e.currentTarget.style.textShadow = "0 0 8px #00ff41"}
                onMouseLeave={(e) => e.currentTarget.style.textShadow = "none"}
              >
                <X size={16} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);