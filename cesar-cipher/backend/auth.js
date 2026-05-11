import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET || "cesar_jwt_secret_2026";

export function signToken(payload) {
  return jwt.sign(payload, SECRET, { expiresIn: "4h" });
}

export function verifyToken(token) {
  return jwt.verify(token, SECRET);
}

export function authMiddleware(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Token não informado." });
  }
  try {
    req.user = verifyToken(header.slice(7));
    next();
  } catch {
    res.status(401).json({ error: "Token inválido ou expirado." });
  }
}