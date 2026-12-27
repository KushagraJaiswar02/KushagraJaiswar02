export type Workflow = {
  name: string;
  summary: string;
  steps: { title: string; detail: string }[];
  otherwise: string;
  repo: string;
  source: { label: string; path: string };
  live?: string;
};

const gh = "https://github.com/KushagraJaiswar02";

export const workflows: Workflow[] = [
  {
    name: "CompShop",
    summary: "Computer shop storefront with checkout, inventory, payments and refunds.",
    steps: [
      { title: "Quote", detail: "The cart is priced on the server. Stock and price changes are caught before an order exists." },
      { title: "Create order", detail: "Inside a MongoDB transaction, an order is saved as awaiting payment." },
      { title: "Reserve stock", detail: "Units move from available to reserved for 15 minutes, and the cart is cleared." },
      { title: "Verify payment", detail: "Amount, currency and reservation deadline must all match." },
      { title: "Confirm", detail: "Reserved stock is consumed and the change is written to the order history." },
    ],
    otherwise: "No payment in time: a worker expires the order and releases the stock.",
    repo: `${gh}/Computer-Shop-E-com`,
    source: { label: "orders/service.ts", path: "Computer-Shop-E-com/blob/main/server/src/orders/service.ts" },
    live: "https://computer-shop-e-com.vercel.app",
  },
  {
    name: "AgenticAI",
    summary: "A terminal assistant where the application, not the model, decides what may run.",
    steps: [
      { title: "Model proposes", detail: "The language model asks for a tool call with arguments." },
      { title: "Scope check", detail: "Calls outside this request's authority, or repeats of a completed action, are refused." },
      { title: "Policy", detail: "A deterministic engine decides: allow, require confirmation, or deny." },
      { title: "Confirm", detail: "For risky actions you approve a single-use token tied to those exact arguments. It expires." },
      { title: "Execute and audit", detail: "The tool runs and the outcome is logged, with arguments redacted." },
    ],
    otherwise: "Denied or declined: the tool does not run.",
    repo: `${gh}/AgenticAI`,
    source: { label: "app/tools.py", path: "AgenticAI/blob/main/app/tools.py" },
  },
  {
    name: "AscendPath",
    summary: "Career-growth platform with roadmaps, mentors and a community.",
    steps: [
      { title: "Enroll", detail: "A progress record is created for this user and roadmap." },
      { title: "Complete a step", detail: "The step is added to the completed list, once." },
      { title: "Update streak", detail: "It grows when the next activity is 1.5 to 36 hours later, and resets after that." },
      { title: "Recalculate", detail: "Progress percentage counts required steps and skips optional ones." },
      { title: "Emit events", detail: "Step completion is announced, plus roadmap completion at 100%." },
    ],
    otherwise: "Not enrolled: the step cannot be marked complete.",
    repo: `${gh}/Ascend-Path`,
    source: { label: "roadmap.service.ts", path: "Ascend-Path/blob/main/src/modules/roadmaps/roadmap.service.ts" },
    live: "https://ascend-path.vercel.app",
  },
];

export const sourceUrl = (path: string) => `${gh}/${path}`;
