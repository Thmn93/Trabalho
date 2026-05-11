import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, Copy, Check, RefreshCw, ChevronRight } from "lucide-react";
import api from "../api/axios";
import { useToast } from "../components/Toast";

export default function Encrypt() {
  const { addToast } = useToast();
  const [form, setForm] = useState({ message: "", step: "" });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState({ hash: false, msg: false });

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.message.trim()) return addToast("Digite uma mensagem.", "warning");
    if (form.step === "") return addToast("Informe o passo.", "warning");

    setLoading(true);
    setResult(null);
    try {
      const { data } = await api.post("/encrypt", {
        message: form.message,
        step: parseInt(form.step),
      });
      setResult(data);
    } catch (err) {
      addToast(err.response?.data?.error || "Erro ao criptografar.", "error");
    } finally {
      setLoading(false);
    }
  }

  function copyToClipboard(text, key) {
    navigator.clipboard.writeText(text);
    setCopied((p) => ({ ...p, [key]: true }));
    setTimeout(() => setCopied((p) => ({ ...p, [key]: false })), 2000);
    addToast("Copiado para a área de transferência!", "success");
  }

  function reset() {
    setForm({ message: "", step: "" });
    setResult(null);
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
                background: "linear-gradient(135deg, #00ff41, #00d9ff)",
                display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: "0 0 30px rgba(0, 255, 65, 0.5), 0 0 15px rgba(0, 217, 255, 0.3)",
                border: "2px solid #00ff41",
              }}
            >
              <Lock size={24} color="#050812" />
            </motion.div>
            <div>
              <h1 style={{ fontSize: 22, fontWeight: 800, color: "#00ff41", fontFamily: '"Roboto Mono", monospace', textShadow: "0 0 10px #00ff41" }}>CRIPTOGRAFAR</h1>
              <p style={{ fontSize: 12, color: "#00d9ff", fontFamily: '"Roboto Mono", monospace', letterSpacing: "0.5px" }}>Cifra de César com Chave de Uso Único</p>
            </div>
          </div>
        </div>

        {/* Form */}
        <div style={{
          background: "linear-gradient(135deg, rgba(10, 14, 39, 0.8), rgba(26, 31, 58, 0.6))",
          border: "2px solid #00d9ff", borderRadius: 8, padding: 24,
          boxShadow: "0 0 30px rgba(0, 217, 255, 0.2), inset 0 0 20px rgba(0, 255, 65, 0.05)",
        }}>
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: 20 }}>
              <label style={labelStyle}>Mensagem</label>
              <textarea
                placeholder="Digite a mensagem a ser criptografada..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                rows={4}
                style={{
                  width: "100%", padding: "12px 14px",
                  background: "linear-gradient(135deg, rgba(10, 14, 39, 0.8), rgba(26, 31, 58, 0.6))",
                  border: "2px solid #00d9ff", borderRadius: 4, color: "#00ff41", fontSize: 14,
                  outline: "none", resize: "vertical",
                  fontFamily: '"Roboto Mono", monospace',
                  transition: "all 0.3s",
                  caretColor: "#00ff41",
                }}
              />
              <div style={{ textAlign: "right", fontSize: 11, color: "#475569", marginTop: 4 }}>
                {form.message.length} caracteres
              </div>
            </div>

            <div style={{ marginBottom: 24 }}>
              <label style={labelStyle}>Passo (deslocamento)</label>
              <div style={{ display: "flex", gap: 10 }}>
                <input
                  type="number"
                  placeholder="Ex: 3 (positivo ou negativo)"
                  value={form.step}
                  onChange={(e) => setForm({ ...form, step: e.target.value })}
                  style={{
                    flex: 1, padding: "12px 14px",
                    background: "linear-gradient(135deg, rgba(10, 14, 39, 0.8), rgba(26, 31, 58, 0.6))",
                    border: "2px solid #00d9ff", borderRadius: 4, color: "#00ff41", fontSize: 14,
                    outline: "none", fontFamily: '"Roboto Mono", monospace',
                    transition: "all 0.3s",
                    caretColor: "#00ff41",
                  }}
                />
                {/* Quick steps */}
                {[-3, -1, 1, 3, 13].map((n) => (
                  <button
                    key={n} type="button"
                    onClick={() => setForm({ ...form, step: String(n) })}
                    style={{
                      padding: "8px 12px",
                      background: form.step === String(n) 
                        ? "linear-gradient(135deg, rgba(0, 255, 65, 0.2), rgba(0, 217, 255, 0.1))" 
                        : "rgba(10, 14, 39, 0.8)",
                      border: `2px solid ${form.step === String(n) ? "#00ff41" : "#00d9ff"}`,
                      borderRadius: 4, 
                      color: form.step === String(n) ? "#00ff41" : "#a8dadc",
                      cursor: "pointer", fontSize: 12, fontWeight: 600,
                      transition: "all 0.15s",
                      fontFamily: '"Roboto Mono", monospace',
                      textTransform: "uppercase",
                    }}
                  >
                    {n > 0 ? `+${n}` : n}
                  </button>
                ))}
              </div>
              <p style={{ fontSize: 11, color: "#475569", marginTop: 6 }}>
                Conjunto: a–z, 0–9 (36 caracteres). Passo negativo funciona ao contrário.
              </p>
            </div>

            <div style={{ display: "flex", gap: 10 }}>
              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                style={{
                  flex: 1, padding: "12px",
                  background: loading 
                    ? "linear-gradient(135deg, rgba(0, 255, 65, 0.2), rgba(0, 217, 255, 0.1))"
                    : "linear-gradient(135deg, #00ff41, #00d9ff)",
                  border: loading ? "2px solid rgba(0, 255, 65, 0.3)" : "2px solid #00ff41",
                  borderRadius: 4,
                  color: loading ? "#6b7280" : "#050812", fontWeight: 700, fontSize: 13,
                  cursor: loading ? "not-allowed" : "pointer",
                  display: "flex", alignItems: "center",
                  justifyContent: "center", gap: 8,
                  boxShadow: loading ? "none" : "0 0 20px rgba(0, 255, 65, 0.5)",
                  transition: "all 0.3s",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                  fontFamily: '"Roboto Mono", monospace',
                }}
              >
                {loading ? <Spinner /> : <><Lock size={16} /> Criptografar</>}
              </motion.button>

              {result && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  type="button"
                  onClick={reset}
                  style={{
                    padding: "12px 16px",
                    background: "rgba(255, 0, 110, 0.1)",
                    border: "2px solid #ff006e",
                    borderRadius: 4, color: "#ff006e",
                    cursor: "pointer",
                    fontWeight: 600,
                    transition: "all 0.3s",
                  }}
                >
                  <RefreshCw size={16} />
                </motion.button>
              )}
            </div>
          </form>
        </div>

        {/* Result */}
        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              style={{ marginTop: 20 }}
            >
              {/* Mensagem cifrada */}
              <ResultCard
                label="Mensagem Criptografada"
                value={result.encrypted}
                color="#00ff41"
                onCopy={() => copyToClipboard(result.encrypted, "msg")}
                copied={copied.msg}
                mono
              />

              {/* Hash */}
              <div style={{ marginTop: 12 }}>
                <div style={{
                  background: "linear-gradient(135deg, rgba(0, 217, 255, 0.1), rgba(0, 255, 65, 0.08))",
                  border: "2px solid #00d9ff",
                  borderRadius: 8, padding: 16,
                  boxShadow: "0 0 20px rgba(0, 217, 255, 0.2)",
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                    <div>
                      <span style={{ fontSize: 11, fontWeight: 700, color: "#00ff41", textTransform: "uppercase", letterSpacing: 1, fontFamily: '"Roboto Mono", monospace' }}>
                        Chave Privada (Hash)
                      </span>
                      <p style={{ fontSize: 11, color: "#a8dadc", marginTop: 2, fontFamily: '"Roboto Mono", monospace' }}>
                        ⚠ Use apenas uma vez — após descriptografar, a chave expira
                      </p>
                    </div>
                    <CopyButton onClick={() => copyToClipboard(result.hash, "hash")} copied={copied.hash} />
                  </div>
                  <div style={{
                    background: "rgba(10, 14, 39, 0.8)", borderRadius: 4, padding: "12px 16px",
                    fontFamily: '"Roboto Mono", monospace',
                    fontSize: 12, color: "#00ff41",
                    wordBreak: "break-all", letterSpacing: 0.5,
                    border: "1px solid rgba(0, 255, 65, 0.2)",
                  }}>
                    {result.hash}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

function ResultCard({ label, value, color, onCopy, copied, mono }) {
  return (
    <div style={{
      background: "linear-gradient(135deg, rgba(10, 14, 39, 0.8), rgba(26, 31, 58, 0.6))",
      border: `2px solid ${color}`,
      borderRadius: 8, padding: 16,
      boxShadow: `0 0 20px ${color}33`,
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
        <span style={{ fontSize: 11, fontWeight: 700, color, textTransform: "uppercase", letterSpacing: 1, fontFamily: '"Roboto Mono", monospace' }}>
          {label}
        </span>
        <CopyButton onClick={onCopy} copied={copied} />
      </div>
      <p style={{
        fontSize: 13, color: "#00ff41", wordBreak: "break-all",
        fontFamily: mono ? '"Roboto Mono", monospace' : '"Space Grotesk", sans-serif',
        lineHeight: 1.6,
      }}>
        {value}
      </p>
    </div>
  );
}

function CopyButton({ onClick, copied }) {
  return (
    <button onClick={onClick} style={{
      display: "flex", alignItems: "center", gap: 5,
      background: copied ? "rgba(0, 255, 65, 0.1)" : "rgba(0, 217, 255, 0.1)",
      border: `1px solid ${copied ? "#00ff41" : "#00d9ff"}`,
      borderRadius: 4, padding: "4px 10px",
      color: copied ? "#00ff41" : "#00d9ff",
      fontSize: 11, cursor: "pointer",
      transition: "all 0.2s",
      fontWeight: 600,
      fontFamily: '"Roboto Mono", monospace',
      textTransform: "uppercase",
    }}>
      {copied ? <Check size={12} /> : <Copy size={12} />}
      {copied ? "Copiado" : "Copiar"}
    </button>
  );
}

function Spinner() {
  return (
    <div style={{
      width: 20, height: 20,
      border: "2px solid rgba(0, 255, 65, 0.2)",
      borderTopColor: "#00ff41",
      borderRadius: "50%",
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