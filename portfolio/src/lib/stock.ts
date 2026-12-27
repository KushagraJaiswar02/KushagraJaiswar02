// Browser model of CompShop's reservation rules (server/src/orders/service.ts).
export type BuyerId = "A" | "B";
export type BuyerState = "idle" | "holding" | "paid" | "rejected" | "expired";

export type Bench = {
  safe: boolean;
  available: number;
  reserved: number;
  sold: number;
  buyers: Record<BuyerId, BuyerState>;
  log: string[];
};

export type Action =
  | { type: "buy"; buyer: BuyerId }
  | { type: "race"; first: BuyerId }
  | { type: "pay"; buyer: BuyerId }
  | { type: "expire" }
  | { type: "reset"; safe: boolean };

export function createBench(safe = true): Bench {
  return { safe, available: 1, reserved: 0, sold: 0, buyers: { A: "idle", B: "idle" }, log: [] };
}

const canBuy = (s: BuyerState) => s !== "holding" && s !== "paid";

function add(bench: Bench, buyer: BuyerId, state: BuyerState, line: string): Bench {
  return { ...bench, buyers: { ...bench.buyers, [buyer]: state }, log: [...bench.log, line] };
}

function reserve(bench: Bench, buyer: BuyerId): Bench {
  return add(
    { ...bench, available: bench.available - 1, reserved: bench.reserved + 1 },
    buyer,
    "holding",
    `${buyer}: unit reserved for 15 minutes`,
  );
}

function buy(bench: Bench, buyer: BuyerId): Bench {
  if (!canBuy(bench.buyers[buyer])) return bench;
  if (bench.available < 1) return add(bench, buyer, "rejected", `${buyer}: rejected, not enough stock`);
  return reserve(bench, buyer);
}

export function step(bench: Bench, action: Action): Bench {
  switch (action.type) {
    case "reset":
      return createBench(action.safe);
    case "buy":
      return buy(bench, action.buyer);
    case "race": {
      const second: BuyerId = action.first === "A" ? "B" : "A";
      const both = canBuy(bench.buyers.A) && canBuy(bench.buyers.B);
      // Without a transaction both requests read the old stock before either writes.
      if (!bench.safe && both && bench.available >= 1) {
        const read = { ...bench, log: [...bench.log, `A and B both read stock = ${bench.available}`] };
        return reserve(reserve(read, action.first), second);
      }
      return buy(buy(bench, action.first), second);
    }
    case "pay":
      if (bench.buyers[action.buyer] !== "holding") return bench;
      return add(
        { ...bench, reserved: bench.reserved - 1, sold: bench.sold + 1 },
        action.buyer,
        "paid",
        `${action.buyer}: payment verified, order confirmed`,
      );
    case "expire":
      return (["A", "B"] as const).reduce(
        (next, id) =>
          next.buyers[id] === "holding"
            ? add(
                { ...next, available: next.available + 1, reserved: next.reserved - 1 },
                id,
                "expired",
                `${id}: reservation expired, unit released`,
              )
            : next,
        bench,
      );
  }
}
