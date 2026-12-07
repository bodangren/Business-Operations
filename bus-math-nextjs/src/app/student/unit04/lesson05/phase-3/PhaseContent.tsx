"use client"

import { useState } from "react"

const receipts = [
  { row: 1, id: "A1", item: "Tea", cups: 10 },
  { row: 2, id: "A2", item: "Coffee", cups: 20 },
  { row: 3, id: "A2", item: "Coffee", cups: 20 },
  { row: 4, id: "A3", item: "Coffee", cups: 15 },
]

/** @returns A practice table for checking a duplicate before editing the workbook. */
export default function Phase3Content() {
  const [excluded, setExcluded] = useState<number | null>(null)
  const kept = receipts.filter(({ row }) => row !== excluded)
  const rawCups = receipts.reduce((sum, receipt) => sum + receipt.cups, 0)
  const cleanCups = kept.reduce((sum, receipt) => sum + receipt.cups, 0)
  let feedback = "Check the sale ID, item, and quantity. Mark the later copy for exclusion."
  if (excluded === 3) {
    feedback = "The second A2 record matches the first. The clean records contain 3 sales and 45 cups."
  } else if (excluded === 2) {
    feedback = "You found the repeated sale. Keep the first copy and exclude the later row."
  } else if (excluded !== null) {
    feedback = "This sale appears once. Restore it to keep its cups in the total."
  }

  return (
    <section className="max-w-4xl space-y-5 rounded-xl border border-indigo-200 bg-indigo-50 p-4 text-slate-900 sm:p-6">
      <h3 className="text-2xl font-semibold tracking-tight text-indigo-950">Rehearse the duplicate check</h3>
      <p>This practice export records individual sales. Keep the first occurrence of each sale. Mark the later duplicate for exclusion from the clean data.</p>
      <div className="overflow-x-auto rounded-lg border border-indigo-200 bg-white">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Raw receipt rows</caption>
          <thead className="bg-indigo-950 text-white">
            <tr>
              <th scope="col" className="p-2">Row</th>
              <th scope="col" className="p-2">Sale ID</th>
              <th scope="col" className="p-2">Item</th>
              <th scope="col" className="p-2">Cups</th>
              <th scope="col" className="p-2">Exclude</th>
            </tr>
          </thead>
          <tbody>
            {receipts.map(({ row, id, item, cups }) => (
              <tr key={row} className={excluded === row ? "border-t bg-amber-50 text-slate-900" : "border-t"}>
                <th scope="row" className="p-2">{row}</th>
                <td className="p-2">{id}</td>
                <td className="p-2">{item}</td>
                <td className="p-2">{cups}</td>
                <td className="p-2">
                  <input type="checkbox" aria-label={`Exclude row ${row}`} checked={excluded === row}
                    onChange={(event) => setExcluded(event.target.checked ? row : null)}
                    className="size-5 accent-blue-700" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figure className="space-y-3 rounded-lg border border-indigo-200 bg-white p-4">
        <figcaption className="font-semibold text-indigo-950">Compare cup totals</figcaption>
        <div aria-live="polite" aria-atomic="true" className="space-y-3">
          {[
            { label: "Raw records", rows: receipts.length, cups: rawCups, color: "bg-indigo-600" },
            { label: "Clean preview", rows: kept.length, cups: cleanCups, color: "bg-emerald-700" },
          ].map(({ label, rows, cups, color }) => (
            <div key={label} className="space-y-1">
              <p className="flex flex-wrap justify-between gap-x-2 text-sm"><strong>{label}</strong><span>{rows} rows, {cups} cups</span></p>
              <div aria-hidden="true" className="h-2.5 rounded-full bg-slate-200">
                <div className={`h-full rounded-full ${color}`} style={{ width: `${(cups / rawCups) * 100}%` }} />
              </div>
            </div>
          ))}
          <p className="rounded-md bg-slate-100 p-3 text-sm">{feedback}</p>
        </div>
      </figure>
      <p>Explain why the raw total stays at 65 cups. Use the same check on weekend records in your workbook.</p>
    </section>
  )
}
