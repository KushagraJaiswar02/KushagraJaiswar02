// Browser model of JARVIS risk levels (app/policy.py and app/confirmation.py).
export type Risk = "SAFE" | "LOW" | "CONFIRM" | "HIGH";

export const calls: { tool: string; risk: Risk }[] = [
  { tool: "read_file", risk: "SAFE" },
  { tool: "create_file", risk: "LOW" },
  { tool: "write_file", risk: "CONFIRM" },
  { tool: "delete_file", risk: "HIGH" },
];

export const needsApproval = (risk: Risk) => risk === "CONFIRM" || risk === "HIGH";

export function approved(risk: Risk, reply: string): boolean {
  if (!needsApproval(risk)) return true;
  const answer = reply.trim().toUpperCase();
  return risk === "HIGH" ? answer === "CONFIRM DELETE" : ["Y", "YES", "PROCEED"].includes(answer);
}
