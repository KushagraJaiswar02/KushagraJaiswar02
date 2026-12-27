"use client";

import { useReducer } from "react";
import { createBench, step, type BuyerId, type BuyerState } from "@/lib/stock";

const source = "https://github.com/KushagraJaiswar02/Computer-Shop-E-com/blob/main/server/src/orders/service.ts";

const status: Record<BuyerState, string> = {
  idle: "waiting",
  holding: "holding the unit",
  paid: "bought it",
  rejected: "rejected",
  expired: "timed out",
};

const button =
  "border border-fg px-3 py-2 font-mono text-sm enabled:hover:bg-fg enabled:hover:text-bg disabled:cursor-not-allowed disabled:opacity-35";

export function LastUnit() {
  const [bench, dispatch] = useReducer(step, true, createBench);
  const holding = Object.values(bench.buyers).includes("holding");
  const oversold = bench.available < 0;
  const canRace = Object.values(bench.buyers).every((s) => s !== "holding" && s !== "paid");

  return (
    <div className="border-2 border-fg bg-surface shadow-[6px_6px_0_var(--color-fg)]">
      <div className="flex items-center justify-between gap-3 border-b-2 border-fg px-4 py-2 font-mono text-xs">
        <span>EXPERIMENT 01 · CompShop · the last GPU</span>
        <button type="button" className="underline" onClick={() => dispatch({ type: "reset", safe: bench.safe })}>
          reset
        </button>
      </div>

      <dl className="grid grid-cols-3 border-b border-line text-center">
        {(["available", "reserved", "sold"] as const).map((key) => (
          <div key={key} className="border-r border-line py-3 last:border-r-0">
            <dt className="font-mono text-xs text-muted">{key}</dt>
            <dd data-testid={key} className={`font-display text-4xl font-bold ${bench[key] < 0 ? "text-accent" : ""}`}>
              {bench[key]}
            </dd>
          </div>
        ))}
      </dl>

      <div className="grid grid-cols-2 border-b border-line">
        {(["A", "B"] as BuyerId[]).map((id) => (
          <div key={id} className="border-r border-line p-4 last:border-r-0">
            <p className="font-display font-semibold">Buyer {id}</p>
            <p data-testid={`status-${id}`} className="mb-3 font-mono text-xs text-muted">{status[bench.buyers[id]]}</p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className={button}
                disabled={bench.buyers[id] === "holding" || bench.buyers[id] === "paid"}
                onClick={() => dispatch({ type: "buy", buyer: id })}
              >
                Buy {id}
              </button>
              <button
                type="button"
                className={button}
                disabled={bench.buyers[id] !== "holding"}
                onClick={() => dispatch({ type: "pay", buyer: id })}
              >
                Pay {id}
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-3 p-4">
        <button
          type="button"
          disabled={!canRace}
          onClick={() => dispatch({ type: "race", first: Math.random() < 0.5 ? "A" : "B" })}
          className="w-full bg-accent px-4 py-3 font-display font-bold text-surface disabled:cursor-not-allowed disabled:opacity-35"
        >
          Both buy at the same instant
        </button>
        <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
          <button type="button" className={button} disabled={!holding} onClick={() => dispatch({ type: "expire" })}>
            Skip 15 minutes
          </button>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              className="accent-accent"
              checked={!bench.safe}
              onChange={(e) => dispatch({ type: "reset", safe: !e.target.checked })}
            />
            turn transactions off
          </label>
        </div>

        <div role="status" className="min-h-24 border-t border-line pt-3 font-mono text-xs leading-relaxed">
          {bench.log.length === 0 && <p className="text-muted">One unit left. Try to sell it twice.</p>}
          {bench.log.slice(-4).map((line, i) => (
            <p key={`${bench.log.length}-${i}`}>{line}</p>
          ))}
          {oversold && <p className="mt-1 font-bold text-accent">OVERSOLD: one GPU, two buyers.</p>}
        </div>

        <p className="font-mono text-xs text-muted">
          Browser simulation, no server calls. Based on{" "}
          <a href={source} className="underline">the real checkout code</a>. The transactions-off mode is a
          what-if, not part of CompShop.
        </p>
      </div>
    </div>
  );
}
