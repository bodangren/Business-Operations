import { withBasePath } from "@/lib/paths"

const steps = [
  { id: "rehearsal-data", sheet: "Data", action: "Find the exact duplicate. Keep the source." },
  { id: "rehearsal-analysis", sheet: "Analysis", action: "Import one record per weekend. Clean and summarize the data." },
  { id: "rehearsal-forecasting", sheet: "Forecasting", action: "Estimate Weekend 9 demand. Test three plans." },
  { id: "rehearsal-dashboard", sheet: "Dashboard", action: "Chart the past orders and compare waste rates." },
  { id: "rehearsal-recommendation", sheet: "Recommendation", action: "Use both checks to support a decision." },
]

/** @returns The rehearsal workbook links and a map of the five sheets. */
export default function LessonContent() {
  return (
    <section className="max-w-4xl space-y-4">
      <h3 className="border-l-4 border-indigo-600 pl-3 text-2xl font-semibold tracking-tight">Open the rehearsal workbook</h3>
      <p>Open the Lesson 7 file for your group. If you need a fresh copy, download <a className="font-semibold underline" href={withBasePath("/resources/unit04-lesson07-student.xlsx")} download="Unit04_L07_Start.xlsx">Unit04_L07_Start.xlsx</a>. The <a className="font-semibold underline" href={withBasePath("/resources/unit04-lesson07-tutorial.md")}>workbook tutorial</a> gives the exact formulas and cell addresses.</p>
      <p>Find the source records in RawPOS on Data. Start with an empty CleanPOS table on Analysis. Import the records, then complete the blue task cells. Keep the five sheet names.</p>
      <figure aria-labelledby="lesson07-workbook-map" className="rounded-xl border border-indigo-200 bg-indigo-50 p-4 text-indigo-950 sm:p-5">
        <figcaption id="lesson07-workbook-map" className="mb-3 font-semibold">Follow the work through the five sheets</figcaption>
        <ol className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map(({ id, sheet, action }, index) => (
            <li key={id} className="min-w-0 rounded-lg border border-indigo-200 bg-white p-3">
              <a href={`#${id}`} className="font-semibold underline [overflow-wrap:anywhere]">{index + 1}. {sheet}</a>
              <p className="mt-1 text-sm">{action}</p>
            </li>
          ))}
        </ol>
      </figure>
      <p>Use the <strong>Do</strong> steps in order. At each checkpoint, explain how the result follows from the source or the plan inputs.</p>
    </section>
  )
}
