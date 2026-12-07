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
    <section className="max-w-4xl space-y-4">
      <h3 className="text-xl font-semibold">Rehearse the duplicate check</h3>
      <p>This practice export records individual sales. Keep the first occurrence of each sale. Mark the later duplicate for exclusion from the clean data.</p>
      <div className="overflow-x-auto rounded-md border">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Raw receipt rows</caption>
          <thead className="bg-slate-100 text-slate-900">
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
      <div aria-live="polite" aria-atomic="true" className="space-y-2 rounded-md border bg-slate-50 p-3 text-slate-900">
        <p><strong>Raw records</strong> {receipts.length} rows, {rawCups} cups</p>
        <p><strong>Clean preview</strong> {kept.length} rows, {cleanCups} cups</p>
        <p>{feedback}</p>
      </div>
      <p>Explain why the raw total stays at 65 cups. Use the same check on weekend records in your workbook.</p>
    </section>
  )
}
