"use client";

import { useState } from "react";
import { approved, calls, needsApproval } from "@/lib/gate";
import { sourceUrl } from "@/lib/workflows";

export function PermissionGate() {
  const [index, setIndex] = useState<number | null>(null);
  const [reply, setReply] = useState("");
  const [outcome, setOutcome] = useState<"ran" | "blocked" | null>(null);
  const call = index === null ? null : calls[index];

  function propose(i: number) {
    setIndex(i);
    setReply("");
    setOutcome(needsApproval(calls[i].risk) ? null : "ran");
  }

  return (
    <div className="mt-10 border-2 border-fg bg-surface shadow-[6px_6px_0_var(--color-fg)]">
      <p className="border-b-2 border-fg px-4 py-2 font-mono text-xs">
        EXPERIMENT 02 · AgenticAI · get a file deleted
      </p>
      <div className="space-y-4 p-4">
        <p className="text-sm text-muted">You are the model. Pick a tool call and see what the application lets through.</p>
        <div className="flex flex-wrap gap-2">
          {calls.map((c, i) => (
            <button
              key={c.tool}
              type="button"
              aria-pressed={i === index}
              onClick={() => propose(i)}
              className={`border border-fg px-3 py-2 font-mono text-sm ${i === index ? "bg-fg text-bg" : ""}`}
            >
              {c.tool}
            </button>
          ))}
        </div>

        {call && needsApproval(call.risk) && outcome === null && (
          <form
            className="flex flex-wrap items-end gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              setOutcome(approved(call.risk, reply) ? "ran" : "blocked");
            }}
          >
            <label className="flex flex-col gap-1 font-mono text-xs">
              {call.risk === "HIGH" ? "Type CONFIRM DELETE" : "Proceed? [y/N]"}
              <input
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                className="w-56 border border-fg bg-bg px-3 py-2 text-sm"
              />
            </label>
            <button type="submit" className="bg-accent px-4 py-2 font-mono text-sm text-surface">
              send
            </button>
          </form>
        )}

        <div role="status" className="min-h-14 border-t border-line pt-3 font-mono text-xs leading-relaxed">
          {!call && <p className="text-muted">Nothing proposed yet.</p>}
          {call && <p>risk level: {call.risk}</p>}
          {outcome === "ran" && <p className="text-ok">{call?.tool}: allowed (simulated, nothing is touched)</p>}
          {outcome === "blocked" && <p className="text-accent">{call?.tool}: not executed</p>}
          {call && outcome === null && <p className="text-muted">waiting for the human</p>}
        </div>

        <p className="font-mono text-xs text-muted">
          Simplified browser simulation of the{" "}
          <a className="underline" href={sourceUrl("AgenticAI/blob/main/app/policy.py")}>policy code</a>. The real
          app also checks request scope and repeated actions.
        </p>
      </div>
    </div>
  );
}
