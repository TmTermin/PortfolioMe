// Browser-only password strength estimate for the Password Lab.
// This is a teaching heuristic, not a real entropy calculation, and
// the password never leaves the visitor's device.
export function scorePassword(password) {
  if (!password) return { score: 0, label: "WAITING" };

  let score = Math.min(45, password.length * 3);
  if (/[a-z]/.test(password)) score += 10;
  if (/[A-Z]/.test(password)) score += 15;
  if (/[0-9]/.test(password)) score += 15;
  if (/[^a-zA-Z0-9]/.test(password)) score += 15;

  score = Math.min(100, score);
  const label = score > 78 ? "STRONG" : score > 46 ? "MEDIUM" : "WEAK";
  return { score, label };
}
