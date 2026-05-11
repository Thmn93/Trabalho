import { randomBytes, createHash } from "crypto";

const CHARS = "abcdefghijklmnopqrstuvwxyz0123456789";
const SIZE = CHARS.length;

export function encrypt(text, step) {
  return text
    .toLowerCase()
    .split("")
    .map((c) => {
      const i = CHARS.indexOf(c);
      return i === -1 ? c : CHARS[((i + step) % SIZE + SIZE) % SIZE];
    })
    .join("");
}

export function decrypt(text, step) {
  return encrypt(text, -step);
}

export function generateHash() {
  const raw = randomBytes(32).toString("hex");
  return createHash("sha256").update(raw).digest("hex").slice(0, 40);
}