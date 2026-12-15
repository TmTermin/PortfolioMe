// Responses for the safe, local terminal in the Cyber Lab.
// Returns null for an unknown command so the UI can report it.
const RESPONSES = {
  help: "commands: about · skills · projects · status · scan · voice · lab · clear · contact",
  about: "TmTermin // cybersecurity student // year 01",
  skills: "linux 76% · web 82% · security 64% · problem solving 88%",
  projects: "News-Signal-bot · TmTermin_Signal · PortfolioMe",
  status: "firewall: active // threat: low // integrity: 98%",
  scan: "safe educational scan queued // use the SCAN button for visual feedback",
  lab: "cyber lab: network · shield · scanner · terminal online",
  contact: "signal open // tmvector.sec@protonmail.com // github.com/TmTermin",
  clear: "",
};

export function terminalResponse(rawCommand) {
  const command = String(rawCommand ?? "").trim().toLowerCase();
  return Object.prototype.hasOwnProperty.call(RESPONSES, command)
    ? RESPONSES[command]
    : null;
}
