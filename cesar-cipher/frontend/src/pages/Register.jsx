import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { UserPlus, Eye, EyeOff, ShieldCheck } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../components/Toast";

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
  borderRadius: 4, color: "#00ff41", fontSize: 13,
  outline: "none", transition: "all 0.3s",
  fontFamily: '"Roboto Mono", monospace',
  caretColor: "#00ff41",
};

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

export default function Register() {
  const { register } = useAuth();
  const { addToast } = useToast();
  const [form, setForm] = useState({ username: "", password: "", confirm: "" });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (form.password !== form.confirm) {
      return addToast("As senhas não coincidem.", "error");
    }
    if (form.password.length < 6) {
      return addToast("Senha mínima de 6 caracteres.", "error");
    }
    setLoading(true);
    try {
      await register(form.username, form.password);
      addToast("Conta criada! Faça login.", "success");
    } catch (err) {
      addToast(err.response?.data?.error || "Erro ao cadastrar.", "error");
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
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
            style={{
              width: 80, height: 80, borderRadius: 8, margin: "0 auto 16px",
              background: "linear-gradient(135deg, #00d9ff, #00ff41)",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 0 50px rgba(0, 217, 255, 0.5), 0 0 30px rgba(0, 255, 65, 0.3)",
              border: "2px solid #00d9ff",
              position: "relative",
            }}
          >
            <UserPlus size={40} color="#050812" />
            <motion.div
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{
                position: "absolute", inset: 0, borderRadius: 8,
                border: "2px solid #00ff41",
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
              color: "#00d9ff",
              textShadow: "0 0 15px #00d9ff",
              letterSpacing: "1px",
            }}
          >
            REGISTRAR
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            style={{ color: "#00ff41", fontSize: 13, letterSpacing: "0.5px", fontFamily: '"Roboto Mono", monospace' }}
          >
            &gt; Crie sua Conta de Acesso
          </motion.p>
        </div>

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
            <div>
              <label style={labelStyle}>Usuário</label>
              <input
                type="text" placeholder="Escolha um nome de usuário"
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                required style={inputStyle}
              />
            </div>

            <div>
              <label style={labelStyle}>Senha</label>
              <div style={{ position: "relative" }}>
                <input
                  type={showPass ? "text" : "password"}
                  placeholder="Mínimo 6 caracteres"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  required style={{ ...inputStyle, paddingRight: 44 }}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  style={{
                    position: "absolute", right: 12, top: "50%",
                    transform: "translateY(-50%)",
                    background: "none", border: "none",
                    cursor: "pointer", color: "#64748b",
                  }}
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>

              {/* Strength bar */}
              {form.password && (
                <div style={{ marginTop: 8, display: "flex", gap: 4 }}>
                  {[1, 2, 3, 4].map((n) => (
                    <div key={n} style={{
                      flex: 1, height: 3, borderRadius: 2,
                      background: form.password.length >= n * 2
                        ? n <= 1 ? "#ff006e" : n <= 2 ? "#ffaa00" : n <= 3 ? "#00d9ff" : "#00ff41"
                        : "rgba(0, 255, 65, 0.1)",
                      transition: "background 0.3s",
                      boxShadow: form.password.length >= n * 2 ? "0 0 8px currentColor" : "none",
                    }} />
                  ))}
                </div>
              )}
            </div>

            <div>
              <label style={labelStyle}>Confirmar Senha</label>
              <input
                type="password" placeholder="Repita a senha"
                value={form.confirm}
                onChange={(e) => setForm({ ...form, confirm: e.target.value })}
                required style={{
                  ...inputStyle,
                  borderColor: form.confirm && form.confirm !== form.password
                    ? "#ff006e" : "#00d9ff",
                  boxShadow: form.confirm && form.confirm !== form.password
                    ? "0 0 15px rgba(255, 0, 110, 0.3)"
                    : "none",
                }}
              />
            </div>

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              style={{
                padding: "12px",
                background: loading 
                  ? "linear-gradient(135deg, rgba(0, 217, 255, 0.2), rgba(0, 255, 65, 0.1))"
                  : "linear-gradient(135deg, #00d9ff, #00ff41)",
                border: loading ? "2px solid rgba(0, 217, 255, 0.3)" : "2px solid #00d9ff",
                borderRadius: 4,
                color: loading ? "#6b7280" : "#050812", fontWeight: 700, fontSize: 13,
                cursor: loading ? "not-allowed" : "pointer",
                display: "flex", alignItems: "center",
                justifyContent: "center", gap: 8,
                boxShadow: loading ? "none" : "0 0 20px rgba(0, 217, 255, 0.5)",
                transition: "all 0.3s",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
                fontFamily: '"Roboto Mono", monospace',
              }}
            >
              {loading ? <Spinner /> : <><UserPlus size={16} /> Criar Conta</>}
            </motion.button>
          </form>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            style={{ textAlign: "center", marginTop: 20, fontSize: 12, color: "#a8dadc", letterSpacing: "0.5px", fontFamily: '"Roboto Mono", monospace' }}
          >
            Já tem conta?{" "}
            <Link to="/login" style={{ 
              color: "#00ff41", 
              fontWeight: 700, 
              textDecoration: "none",
              textShadow: "0 0 10px #00ff41",
              transition: "all 0.3s",
            }}>
              Fazer Login
            </Link>
          </motion.p>
        </motion.div>
      </motion.div>
    </div>
  );
}