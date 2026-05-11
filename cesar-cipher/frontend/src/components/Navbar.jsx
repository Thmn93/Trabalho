import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Lock, Unlock, LogOut, ShieldCheck, History } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const links = [
  { to: "/encrypt", label: "Criptografar", icon: Lock },
  { to: "/decrypt", label: "Descriptografar", icon: Unlock },
  { to: "/history", label: "Histórico", icon: History },
];

export default function Navbar() {
  const { logout, user } = useAuth();
  const { pathname } = useLocation();

  return (
    <nav style={{
      background: "linear-gradient(180deg, rgba(10,14,39,0.95), rgba(26,31,58,0.85))",
      backdropFilter: "blur(20px)",
      borderBottom: "2px solid #00d9ff",
      borderBottomStyle: "double",
      padding: "0 32px",
      display: "flex",
      alignItems: "center",
      height: 64,
      position: "sticky",
      top: 0,
      zIndex: 100,
      boxShadow: "0 0 30px rgba(0, 217, 255, 0.2), inset 0 0 20px rgba(0, 255, 65, 0.05)",
    }}>
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginRight: 40 }}>
        <motion.div 
          whileHover={{ scale: 1.1 }}
          style={{
            width: 40, height: 40, borderRadius: 4,
            background: "linear-gradient(135deg, #00ff41, #00d9ff)",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 0 30px rgba(0, 255, 65, 0.6), 0 0 15px rgba(0, 217, 255, 0.4)",
            border: "2px solid #00ff41",
          }}
        >
          <ShieldCheck size={20} color="#050812" />
        </motion.div>
        <span style={{ 
          fontWeight: 700, 
          fontSize: 16, 
          letterSpacing: 1.5,
          fontFamily: '"Roboto Mono", monospace',
          textTransform: "uppercase",
          color: "#00ff41",
          textShadow: "0 0 10px #00ff41",
        }}>
          Cipher <span style={{ color: "#00d9ff", textShadow: "0 0 10px #00d9ff" }}>MATRIX</span>
        </span>
      </div>

      {/* Links */}
      <div style={{ display: "flex", gap: 4, flex: 1 }}>
        {links.map(({ to, label, icon: Icon }) => {
          const active = pathname === to;
          return (
            <motion.div
              key={to}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                to={to}
                style={{
                  display: "flex", alignItems: "center", gap: 7,
                  padding: "8px 16px", borderRadius: 4, textDecoration: "none",
                  fontSize: 12, fontWeight: 600,
                  color: active ? "#00ff41" : "#a8dadc",
                  background: active 
                    ? "linear-gradient(135deg, rgba(0, 255, 65, 0.15), rgba(0, 217, 255, 0.1))" 
                    : "transparent",
                  border: active ? "1px solid #00ff41" : "1px solid transparent",
                  transition: "all 0.3s ease",
                  position: "relative",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                  boxShadow: active ? "0 0 15px rgba(0, 255, 65, 0.3)" : "none",
                  fontFamily: '"Roboto Mono", monospace',
                }}
              >
                <Icon size={15} />
                {label}
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* User */}
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <motion.div 
          whileHover={{ scale: 1.05 }}
          style={{
            display: "flex", alignItems: "center", gap: 8,
            padding: "8px 14px", borderRadius: 4,
            background: "linear-gradient(135deg, rgba(0, 217, 255, 0.1), rgba(0, 255, 65, 0.05))",
            border: "1px solid #00d9ff",
            boxShadow: "0 0 15px rgba(0, 217, 255, 0.2)",
          }}
        >
          <div style={{
            width: 28, height: 28, borderRadius: "50%",
            background: "linear-gradient(135deg, #00ff41, #00d9ff)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 11, fontWeight: 700, color: "#050812",
            boxShadow: "0 0 10px rgba(0, 255, 65, 0.5)",
          }}>
            {user?.username?.[0]?.toUpperCase()}
          </div>
          <span style={{ 
            fontSize: 13, 
            color: "#00d9ff",
            fontFamily: '"Roboto Mono", monospace',
            textTransform: "uppercase",
            fontWeight: 600,
          }}>
            {user?.username}
          </span>
        </motion.div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          onClick={logout}
          style={{
            display: "flex", alignItems: "center", gap: 6,
            background: "rgba(255, 0, 110, 0.1)",
            border: "1px solid #ff006e",
            borderRadius: 4, padding: "8px 14px",
            color: "#ff006e", fontSize: 12, cursor: "pointer",
            transition: "all 0.3s ease",
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "0.5px",
            fontFamily: '"Roboto Mono", monospace',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow = "0 0 20px rgba(255, 0, 110, 0.5)";
            e.currentTarget.style.borderColor = "#ff006e";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = "none";
            e.currentTarget.style.borderColor = "#ff006e";
          }}
        >
          <LogOut size={14} />
          Sair
        </motion.button>
      </div>
    </nav>
  );
}