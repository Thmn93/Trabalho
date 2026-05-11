import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ShieldCheck, Eye, EyeOff, LogIn } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../components/Toast";

export default function Login() {
  const { login } = useAuth();
  const { addToast } = useToast();
  const [form, setForm] = useState({ username: "", password: "" });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      await login(form.username, form.password);
    } catch (err) {
      addToast(err.response?.data?.error || "Erro ao fazer login.", "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center",
      justifyContent: "center", padding: 20, position: "relative",
    }}>
      {/* Glow Cyberpunk - Verde */}
      <div style={{
        position: "fixed", top: "10%", left: "10%",
        width: 500, height: 500, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(0, 255, 65, 0.1) 0%, transparent 70%)",
        pointerEvents: "none",
        filter: "blur(40px)",
      }} />
      
      {/* Glow Cyberpunk - Azul */}
      <div style={{
        position: "fixed", bottom: "10%", right: "10%",
        width: 600, height: 600, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(0, 217, 255, 0.1) 0%, transparent 70%)",
        pointerEvents: "none",
        filter: "blur(40px)",
      }} />

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        style={{ width: "100%", maxWidth: 420, zIndex: 10 }}
      >
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
            style={{
              width: 80, height: 80, borderRadius: 8, margin: "0 auto 16px",
              background: "linear-gradient(135deg, #00ff41, #00d9ff)",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 0 50px rgba(0, 255, 65, 0.5), 0 0 30px rgba(0, 217, 255, 0.3)",
              border: "2px solid #00ff41",
              position: "relative",
            }}
          >
            <ShieldCheck size={40} color="#050812" />
            <motion.div
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{
                position: "absolute", inset: 0, borderRadius: 8,
                border: "2px solid #00d9ff",
                pointerEvents: "none",
              }}
            />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            style={{ 
              fontSize: 28, 
              fontWeight: 800, 
              marginBottom: 6,
              fontFamily: '"Roboto Mono", monospace',
              textTransform: "uppercase",
              color: "#00ff41",
              textShadow: "0 0 15px #00ff41",
              letterSpacing: "1px",
            }}
          >
            CIPHER MATRIX
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            style={{ color: "#00d9ff", fontSize: 13, letterSpacing: "0.5px", fontFamily: '"Roboto Mono", monospace' }}
          >
            &gt; Autenticação de Acesso Necessária
          </motion.p>
        </div>

        {/* Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          style={{
            background: "linear-gradient(135deg, rgba(10, 14, 39, 0.8), rgba(26, 31, 58, 0.6))",
            border: "2px solid #00d9ff",
            borderRadius: 8,
            padding: 32,
            boxShadow: "0 0 40px rgba(0, 217, 255, 0.3), inset 0 0 30px rgba(0, 255, 65, 0.05)",
            position: "relative",
          }}
        >
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <Field label="Usuário">
              <input
                type="text"
                placeholder="Digite seu usuário"
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                required
                style={inputStyle}
              />
            </Field>

            <div>
              <label style={labelStyle}>Senha</label>
              <div style={{ position: "relative" }}>
                <input
                  type={showPass ? "text" : "password"}
                  placeholder="Digite sua senha"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  required
                  style={{ ...inputStyle, paddingRight: 44 }}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  style={{
                    position: "absolute", right: 12, top: "50%",
                    transform: "translateY(-50%)",
                    background: "none", border: "none",
                    cursor: "pointer", color: "#00ff41",
                    transition: "all 0.3s",
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.textShadow = "0 0 10px #00ff41"}
                  onMouseLeave={(e) => e.currentTarget.style.textShadow = "none"}
                >
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={!loading ? { scale: 1.02 } : {}}
              whileTap={!loading ? { scale: 0.98 } : {}}
              style={{
                padding: "14px",
                background: loading
                  ? "linear-gradient(135deg, rgba(0, 255, 65, 0.2), rgba(0, 217, 255, 0.1))"
                  : "linear-gradient(135deg, #00ff41, #00d9ff)",
                border: loading ? "2px solid rgba(0, 255, 65, 0.3)" : "2px solid #00ff41",
                borderRadius: 4,
                color: loading ? "#6b7280" : "#050812",
                fontWeight: 700,
                fontSize: 13,
                cursor: loading ? "not-allowed" : "pointer",
                display: "flex", alignItems: "center",
                justifyContent: "center", gap: 8,
                boxShadow: loading ? "none" : "0 0 30px rgba(0, 255, 65, 0.5)",
                transition: "all 0.3s",
                textTransform: "uppercase",
                letterSpacing: "1px",
                fontFamily: '"Roboto Mono", monospace',
              }}
            >
              {loading ? <Spinner /> : <><LogIn size={16} /> Entrar</>}
            </motion.button>
          </form>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            style={{ textAlign: "center", marginTop: 20, fontSize: 12, color: "#a8dadc", letterSpacing: "0.5px" }}
          >
            Sem conta?{" "}
            <Link to="/register" style={{ 
              color: "#00ff41", 
              fontWeight: 700, 
              textDecoration: "none",
              textShadow: "0 0 10px #00ff41",
              transition: "all 0.3s",
            }}>
              Cadastre-se Aqui
            </Link>
          </motion.p>
        </motion.div>
      </motion.div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label style={labelStyle}>{label}</label>
      {children}
    </div>
  );
}

function Spinner() {
  return (
    <div style={{
      width: 20, height: 20, border: "2px solid rgba(0, 255, 65, 0.2)",
      borderTopColor: "#00ff41", borderRadius: "50%",
      animation: "spin 0.8s linear infinite",
      boxShadow: "0 0 10px rgba(0, 255, 65, 0.5)",
    }} />
  );
}

const labelStyle = {
  display: "block", marginBottom: 6, fontSize: 11,
  fontWeight: 600, color: "#00d9ff",
  textTransform: "uppercase", letterSpacing: 1,
  fontFamily: '"Roboto Mono", monospace',
};

const inputStyle = {
  width: "100%", padding: "12px 14px",
  background: "linear-gradient(135deg, rgba(10, 14, 39, 0.8), rgba(26, 31, 58, 0.6))",
  border: "2px solid #00d9ff",
  borderRadius: 4, 
  color: "#00ff41", 
  fontSize: 14,
  outline: "none", 
  transition: "all 0.3s",
  fontFamily: '"Roboto Mono", monospace',
};