import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Unlock, KeyRound, MessageSquare, ShieldAlert } from "lucide-react";
import api from "../api/axios";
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
  outline: "none", fontFamily: '"Roboto Mono", monospace',
  transition: "all 0.3s",
  caretColor: "#00ff41",
};

function Spinner() {
  return (
    <div style={{
      width: 20, height: 20,
      border: "2px solid rgba(0, 217, 255, 0.2)",
      borderTopColor: "#00d9ff",
      borderRadius: "50%",
      animation: "spin 0.8s linear infinite",
      boxShadow: "0 0 10px rgba(0, 217, 255, 0.5)",
    }} />
  );
}

export default function Decrypt() {
  const { addToast } = useToast();
  const [form, setForm] = useState({ message: "", hash: "" });
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setResult(null);
    setError(null);
    setLoading(true);
    try {
      const { data } = await api.post("/decrypt", {
        message: form.message,
        hash: form.hash.trim(),
      });
      setResult(data.decrypted);
      addToast("Mensagem descriptografada com sucesso!", "success");
    } catch (err) {
      const msg = err.response?.data?.error || "Erro ao descriptografar.";
      setError(msg);
      addToast(msg, "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ maxWidth: 680, margin: "0 auto", padding: "40px 20px" }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        {/* Header */}
        <div style={{ marginBottom: 32 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
            <motion.div 
              whileHover={{ scale: 1.1 }}
              style={{
                width: 48, height: 48, borderRadius: 6,
                background: "linear-gradient(135deg, #00d9ff, #00ff41)",
                display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: "0 0 30px rgba(0, 217, 255, 0.5), 0 0 15px rgba(0, 255, 65, 0.3)",
                border: "2px solid #00d9ff",
              }}
            >
              <Unlock size={24} color="#050812" />
            </motion.div>
            <div>
              <h1 style={{ fontSize: 22, fontWeight: 800, color: "#00d9ff", fontFamily: '"Roboto Mono", monospace', textShadow: "0 0 10px #00d9ff" }}>DESCRIPTOGRAFAR</h1>
              <p style={{ fontSize: 12, color: "#00ff41", fontFamily: '"Roboto Mono", monospace', letterSpacing: "0.5px" }}>Informe a Mensagem e o Hash de Uso Único</p>
            </div>
          </div>
        </div>

        {/* Info banner */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          style={{
            background: "linear-gradient(135deg, rgba(0, 217, 255, 0.1), rgba(0, 255, 65, 0.08))",
            border: "2px solid #00d9ff",
            borderRadius: 6, padding: "12px 14px",
            display: "flex", alignItems: "center", gap: 10,
            marginBottom: 20, fontSize: 12, color: "#00d9ff",
            fontFamily: '"Roboto Mono", monospace',
            fontWeight: 600,
          }}
        >
          <ShieldAlert size={16} />
          O hash é de uso único. Após a descriptografia bem-sucedida, ele expira automaticamente.
        </motion.div>

        {/* Form */}
        <div style={{
          background: "linear-gradient(135deg, rgba(10, 14, 39, 0.8), rgba(26, 31, 58, 0.6))",
          border: "2px solid #00d9ff", borderRadius: 8, padding: 24,
          boxShadow: "0 0 30px rgba(0, 217, 255, 0.2), inset 0 0 20px rgba(0, 255, 65, 0.05)",
        }}>
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div>
              <label style={labelStyle}>
                <MessageSquare size={11} style={{ marginRight: 5, verticalAlign: "middle" }} />
                Mensagem Criptografada
              </label>
              <textarea
                placeholder="Cole aqui a mensagem criptografada..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                rows={4}
                required
                style={{
                  ...inputStyle, resize: "vertical",
                  fontFamily: "JetBrains Mono, monospace",
                }}
              />
            </div>

            <div>
              <label style={labelStyle}>
                <KeyRound size={11} style={{ marginRight: 5, verticalAlign: "middle" }} />
                Hash (chave privada)
              </label>
              <input
                type="text"
                placeholder="Cole aqui o hash gerado na criptografia"
                value={form.hash}
                onChange={(e) => setForm({ ...form, hash: e.target.value })}
                required
                style={{
                  ...inputStyle,
                  fontFamily: "JetBrains Mono, monospace",
                  letterSpacing: 1,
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
              {loading ? <Spinner /> : <><Unlock size={16} /> Descriptografar</>}
            </motion.button>
          </form>
        </div>

        {/* Result */}
        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10 }}
              style={{ marginTop: 20 }}
            >
              <div style={{
                background: "linear-gradient(135deg, rgba(0, 255, 65, 0.1), rgba(0, 217, 255, 0.1))",
                border: "2px solid #00ff41",
                borderRadius: 8, padding: 20,
                boxShadow: "0 0 20px rgba(0, 255, 65, 0.3)",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                  <div style={{
                    width: 28, height: 28, borderRadius: 4,
                    background: "rgba(0, 255, 65, 0.15)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <Unlock size={14} color="#00ff41" />
                  </div>
                  <span style={{ fontSize: 11, fontWeight: 700, color: "#00ff41", textTransform: "uppercase", letterSpacing: 1, fontFamily: '"Roboto Mono", monospace' }}>
                    Mensagem Original
                  </span>
                </div>
                <p style={{
                  fontSize: 14, color: "#00ff41",
                  lineHeight: 1.7, wordBreak: "break-word",
                  fontFamily: '"Roboto Mono", monospace',
                }}>
                  {result}
                </p>
              </div>
            </motion.div>
          )}

          {error && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              style={{
                marginTop: 20,
                background: "rgba(239,68,68,0.08)",
                border: "1px solid rgba(239,68,68,0.3)",
                borderRadius: 12, padding: 16,
                display: "flex", alignItems: "center", gap: 10,
              }}
            >
              <ShieldAlert size={18} color="#ef4444" />
              <span style={{ color: "#fca5a5", fontSize: 14 }}>{error}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}