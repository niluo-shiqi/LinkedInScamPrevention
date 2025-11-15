(function() {
  const pageText = document.body.innerText.toLowerCase();

  const RULES = [
    {
      phrases: [
        "we will send you checks",
        "receive payments and forward",
        "money transfer agent",
        "payment processing agent",
        "keep a percentage as your commission"
      ],
      score: 3,
      reason: "Mentions handling checks or moving money for others."
    },
    {
      phrases: [
        "training fee",
        "equipment fee",
        "registration fee",
        "onboarding fee",
        "pay a fee"
      ],
      score: 2,
      reason: "Mentions paying fees or buying equipment upfront."
    },
    {
      phrases: [
        "no experience required",
        "no experience necessary",
        "simple tasks",
        "easy work"
      ],
      score: 1,
      reason: "Very easy/vague work advertised."
    },
    {
      phrases: [
        "$2000 per week",
        "$3000 per week",
        "3000$ per week",
        "5000 per month"
      ],
      score: 2,
      reason: "Unusually high pay mentioned."
    },
    {
      phrases: [
        "telegram",
        "whatsapp",
        "google hangouts",
        "text-only interview",
        "chat interview only"
      ],
      score: 1,
      reason: "Interview happening only over chat/messaging apps."
    }
  ];

  let score = 0;
  const reasons = [];

  RULES.forEach(rule => {
    const hit = rule.phrases.some(p => pageText.includes(p));
    if (hit) {
      score += rule.score;
      reasons.push(rule.reason);
    }
  });

  let risk = "low";
  if (score >= 4) risk = "high";
  else if (score >= 2) risk = "medium";

  // Only show UI on actual job pages with some text
  if (!pageText || pageText.length < 500) return;

  injectBadge(risk, Array.from(new Set(reasons)));
})();

function injectBadge(risk, reasons) {
  const badge = document.createElement("div");
  badge.id = "job-scam-checker-badge";
  badge.textContent =
    risk === "high" ? "⚠ Job Risk: HIGH" :
    risk === "medium" ? "⚠ Job Risk: MED" :
    "✓ Job Risk: LOW";

  Object.assign(badge.style, {
    position: "fixed",
    bottom: "20px",
    right: "20px",
    padding: "8px 12px",
    borderRadius: "999px",
    background:
      risk === "high" ? "#fecaca" :
      risk === "medium" ? "#fef9c3" :
      "#bbf7d0",
    color: "#111827",
    fontSize: "12px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
    zIndex: 2147483647,
    cursor: "pointer",
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif"
  });

  badge.addEventListener("click", () => showPanel(risk, reasons));

  document.body.appendChild(badge);
}

function showPanel(risk, reasons) {
  const existing = document.getElementById("job-scam-checker-panel");
  if (existing) {
    existing.remove();
    return;
  }

  const panel = document.createElement("div");
  panel.id = "job-scam-checker-panel";

  const title =
    risk === "high" ? "This job looks high-risk." :
    risk === "medium" ? "This job shows some warning signs." :
    "No obvious scam signs found.";

  panel.innerHTML = `
    <div style="font-weight:600; margin-bottom:4px;">${title}</div>
    ${
      reasons.length
        ? `<ul style="padding-left:18px; margin:4px 0 8px;">
             ${reasons.map(r => `<li>${r}</li>`).join("")}
           </ul>`
        : ""
    }
    <div style="font-size:12px; color:#4b5563;">
      Remember: never pay upfront, never deposit checks for an employer,
      and don't share SSN or bank info before a formal written offer.
    </div>
  `;

  Object.assign(panel.style, {
    position: "fixed",
    bottom: "60px",
    right: "20px",
    maxWidth: "280px",
    padding: "10px 12px",
    borderRadius: "8px",
    background: "#f9fafb",
    border: "1px solid #e5e7eb",
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
    fontSize: "12px",
    zIndex: 2147483647,
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif"
  });

  document.body.appendChild(panel);
}
