import test from "node:test";
import assert from "node:assert/strict";

import { scorePassword } from "../src/lib/password.js";

test("an empty password is waiting, not weak", () => {
  assert.deepEqual(scorePassword(""), { score: 0, label: "WAITING" });
});

test("a short lowercase-only password is weak", () => {
  const result = scorePassword("password");
  assert.equal(result.label, "WEAK");
  assert.ok(result.score <= 46);
});

test("mixed case and digits reach medium", () => {
  const result = scorePassword("Password1");
  assert.equal(result.label, "MEDIUM");
});

test("a long password with every character class is strong", () => {
  const result = scorePassword("Correct-Horse-42!");
  assert.equal(result.label, "STRONG");
  assert.ok(result.score > 78);
});

test("the score never exceeds 100", () => {
  const result = scorePassword("Aa1!".repeat(40));
  assert.equal(result.score, 100);
});

test("adding character classes never lowers the score", () => {
  const base = scorePassword("abcdefghij").score;
  const withUpper = scorePassword("Abcdefghij").score;
  const withDigit = scorePassword("Abcdefghi1").score;
  const withSymbol = scorePassword("Abcdefghi1!").score;
  assert.ok(withUpper >= base);
  assert.ok(withDigit >= withUpper);
  assert.ok(withSymbol >= withDigit);
});
