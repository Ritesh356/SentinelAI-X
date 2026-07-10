// src/data/scenarios.js
export const scenarios = {
  normal: {
    riskLevel: 20,
    zones: { A: "green", B: "green", C: "green" },
    // ... baaki data
  },
  emergency: {
    riskLevel: 95,
    zones: { A: "green", B: "yellow", C: "red" },
  },
};