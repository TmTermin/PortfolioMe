import test from "node:test";
import assert from "node:assert/strict";

import { terminalResponse } from "../src/lib/terminal.js";

test("help lists the available commands", () => {
  assert.match(terminalResponse("help"), /about/);
  assert.match(terminalResponse("help"), /projects/);
});

test("commands are case-insensitive and trimmed", () => {
  assert.equal(terminalResponse("  ABOUT "), terminalResponse("about"));
});

test("projects names the real projects", () => {
  const output = terminalResponse("projects");
  assert.match(output, /News-Signal-bot/);
  assert.match(output, /TmTermin_Signal/);
  assert.match(output, /PortfolioMe/);
});

test("clear returns an empty response, not an unknown command", () => {
  assert.equal(terminalResponse("clear"), "");
});

test("unknown and empty commands return null", () => {
  assert.equal(terminalResponse("rm -rf /"), null);
  assert.equal(terminalResponse(""), null);
  assert.equal(terminalResponse(undefined), null);
});
