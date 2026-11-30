"use client";

import { useState } from "react";

const demandOptions = [
  { label: "Quiet weekend", orders: 60 },
  { label: "Typical weekend", orders: 90 },
  { label: "Busy weekend", orders: 120 },
];
const wasteTarget = 3;

/** @returns A simulator for the trade-off between waste and unmet demand. */
export default function Phase4Content() {
  const [demand, setDemand] = useState(90);
  const [prepared, setPrepared] = useState(95);
  const sold = Math.min(prepared, demand);
  const wasted = prepared - sold;
  const unmet = demand - sold;
  const wasteRate = prepared === 0 ? null : (wasted / prepared) * 100;
  const meetsWasteTarget = wasted * 100 <= prepared * wasteTarget;
  const meetsDemand = unmet === 0;

  let feedback = "This plan covers demand and meets the waste target.";
  if (wasteRate === null) {
    feedback = "This plan leaves orders unfilled. Prepare at least one croissant to calculate a waste rate.";
  } else if (!meetsDemand) {
    feedback = "This plan meets the waste target, but it leaves orders unfilled. Try preparing more.";
  } else if (!meetsWasteTarget) {
    feedback = "This plan covers demand, but it exceeds the waste target. Try preparing fewer.";
  }

  return (
    <section aria-labelledby="weekend-decision-heading" className="mx-auto max-w-4xl space-y-5 rounded-lg border border-slate-200 p-4 sm:p-6">
      <div className="space-y-2">
        <h3 id="weekend-decision-heading" className="text-xl font-semibold text-slate-900 sm:text-2xl">
          Weekend Decision Simulator
        </h3>
        <p className="text-sm text-slate-700">
          Choose a demand scenario. Change how many croissants you prepare until you cover all orders and waste 3% or less.
        </p>
        <p className="text-sm text-slate-600">
          Each order is for one croissant. The demand figures are estimates. The simulator treats unsold croissants as waste.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium text-slate-900">
          Demand scenario
          <select
            value={demand}
            onChange={(event) => setDemand(Number(event.target.value))}
            className="min-h-11 w-full rounded-md border border-slate-400 bg-white px-3 text-slate-900"
          >
            {demandOptions.map(({ label, orders }) => (
              <option key={orders} value={orders}>{label} ({orders} orders)</option>
            ))}
          </select>
        </label>
        <div>
          <label htmlFor="weekend-prepared" className="flex justify-between gap-2 text-sm font-medium text-slate-900">
            Croissants prepared <span className="tabular-nums">{prepared}</span>
          </label>
          <input
            id="weekend-prepared"
            type="range"
            min={0}
            max={150}
            value={prepared}
            onChange={(event) => setPrepared(Number(event.target.value))}
            className="mx-0 h-11 w-full accent-blue-700"
          />
        </div>
      </div>

      <div aria-live="polite" aria-atomic="true" className="space-y-3">
        <dl className="grid grid-cols-2 gap-3 border-y border-slate-200 py-4 sm:grid-cols-4">
          <div><dt className="text-sm text-slate-600">Sold</dt><dd className="text-xl font-semibold tabular-nums">{sold}</dd></div>
          <div><dt className="text-sm text-slate-600">Wasted</dt><dd className="text-xl font-semibold tabular-nums">{wasted}</dd></div>
          <div><dt className="text-sm text-slate-600">Unfilled orders</dt><dd className="text-xl font-semibold tabular-nums">{unmet}</dd></div>
          <div><dt className="text-sm text-slate-600">Waste rate</dt><dd className="text-xl font-semibold tabular-nums">
            {wasteRate === null ? "Undefined" : `${wasteRate.toFixed(2)}%`}
          </dd></div>
        </dl>
        <p className="text-sm font-medium text-slate-900">{feedback}</p>
      </div>
    </section>
  );
}
