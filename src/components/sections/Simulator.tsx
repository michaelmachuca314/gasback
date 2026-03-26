import { useState } from "react";

const scenarios = {
  "30d": {
    label: "Last 30 days",
    paid: 10,
    received: 14,
    explanation: "Gas prices moved several times, triggering multiple small payouts.",
  },
  "90d": {
    label: "Last 90 days",
    paid: 30,
    received: 52,
    explanation:
      "Gas prices had a few larger swings, leading to higher payouts.",
  },
  "1y": {
    label: "Last 12 months",
    paid: 120,
    received: 210,
    explanation:
      "Volatile gas prices created multiple payout opportunities throughout the year.",
  },
};

export default function Simulator() {
  const [selected, setSelected] = useState<keyof typeof scenarios>("90d");

  const data = scenarios[selected];
  const net = data.received - data.paid;

  return (
    <section className="border-b border-slate-100 bg-slate-50">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            What you could have made
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Based on real gas price movements.
          </p>
        </div>

        {/* timeframe selector */}
        <div className="mt-10 flex gap-3">
          {Object.entries(scenarios).map(([key, value]) => (
            <button
              key={key}
              onClick={() => setSelected(key as keyof typeof scenarios)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                selected === key
                  ? "bg-blue-600 text-white"
                  : "bg-white text-slate-600 border border-slate-200"
              }`}
            >
              {value.label}
            </button>
          ))}
        </div>

        {/* results */}
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          <div className="rounded-3xl border border-slate-200 bg-white p-6">
            <p className="text-sm text-slate-500">You paid</p>
            <p className="mt-2 text-3xl font-semibold text-slate-950">
              ${data.paid}
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6">
            <p className="text-sm text-slate-500">You received</p>
            <p className="mt-2 text-3xl font-semibold text-slate-950">
              ${data.received}
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6">
            <p className="text-sm text-slate-500">Net</p>
            <p className="mt-2 text-3xl font-semibold text-blue-600">
              +${net}
            </p>
          </div>
        </div>

        {/* explanation */}
        <div className="mt-6 max-w-xl text-sm text-slate-600">
          {data.explanation}
        </div>
      </div>
    </section>
  );
}