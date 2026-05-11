import express from "express";
import cors from "cors";
import bcrypt from "bcryptjs";
import { initDb, getDb, saveDb, dbHelpers } from "./database.js";
import { encrypt, decrypt, generateHash } from "./cipher.js";
import { signToken, authMiddleware } from "./auth.js";

const app = express();
app.use(cors());
app.use(express.json());

// ─── AUTH ────────────────────────────────────────────────────

app.post("/api/register", async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password)
    return res.status(400).json({ error: "Campos obrigatórios." });

  if (password.length < 6)
    return res.status(400).json({ error: "Senha mínima de 6 caracteres." });

  const exists = dbHelpers.prepare("SELECT id FROM usuarios WHERE username = ?").get(username);
  if (exists) return res.status(409).json({ error: "Usuário já existe." });

  const hash = await bcrypt.hash(password, 12);
  dbHelpers.prepare("INSERT INTO usuarios (username, password_hash) VALUES (?, ?)").run(username, hash);

  res.status(201).json({ message: "Usuário criado com sucesso." });
});

app.post("/api/login", async (req, res) => {
  const { username, password } = req.body;

  const user = dbHelpers.prepare("SELECT * FROM usuarios WHERE username = ?").get(username);
  if (!user) return res.status(401).json({ error: "Credenciais inválidas." });

  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) return res.status(401).json({ error: "Credenciais inválidas." });

  const token = signToken({ id: user.id, username: user.username });
  res.json({ token, username: user.username });
});

// ─── CIPHER ──────────────────────────────────────────────────

app.post("/api/encrypt", authMiddleware, (req, res) => {
  const { message, step } = req.body;

  if (!message || step === undefined)
    return res.status(400).json({ error: "Campos obrigatórios." });

  const stepInt = parseInt(step);
  if (isNaN(stepInt))
    return res.status(400).json({ error: "Passo deve ser um número inteiro." });

  const encrypted = encrypt(message, stepInt);
  const hash = generateHash();

  dbHelpers.prepare(
    `INSERT INTO mensagens (usuario_id, mensagem_cifrada, hash_chave, passo)
     VALUES (?, ?, ?, ?)`
  ).run(req.user.id, encrypted, hash, stepInt);

  res.json({ encrypted, hash });
});

app.post("/api/decrypt", authMiddleware, (req, res) => {
  const { message, hash } = req.body;

  if (!message || !hash)
    return res.status(400).json({ error: "Campos obrigatórios." });

  const record = dbHelpers.prepare("SELECT * FROM mensagens WHERE hash_chave = ?").get(hash);

  if (!record)
    return res.status(404).json({ error: "Hash inválido. Chave não encontrada." });

  if (record.usado)
    return res.status(410).json({ error: "Este hash já foi utilizado. A chave é de uso único." });

  const decrypted = decrypt(message, record.passo);

  dbHelpers.prepare("UPDATE mensagens SET usado = 1 WHERE hash_chave = ?").run(hash);

  res.json({ decrypted });
});

// ─── HISTÓRICO ───────────────────────────────────────────────

app.get("/api/history", authMiddleware, (req, res) => {
  const rows = dbHelpers
    .prepare(
      `SELECT id, mensagem_cifrada, hash_chave, passo, usado, criado_em
       FROM mensagens WHERE usuario_id = ?
       ORDER BY criado_em DESC LIMIT 20`
    )
    .all(req.user.id);

  res.json(rows);
});

// ─── START ───────────────────────────────────────────────────

async function startServer() {
  await initDb();
  app.listen(3001, () => console.log("Backend rodando em http://localhost:3001"));
}

startServer();