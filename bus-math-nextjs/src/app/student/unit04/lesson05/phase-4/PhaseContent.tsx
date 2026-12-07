import { withBasePath } from "@/lib/paths"

const summary = [
  ["B16", "Raw records", "=COUNT(RawPOS[Weekend])"],
  ["B17", "Clean records", "=COUNT(CleanPOS[Weekend])"],
  ["B18", "Mean orders", "=AVERAGE(CleanPOS[Orders])"],
  ["B19", "Median orders", "=MEDIAN(CleanPOS[Orders])"],
  ["B20", "Sample standard deviation", "=STDEV.S(CleanPOS[Orders])"],
  ["B21", "Historical waste rate", "=SUM(CleanPOS[Units wasted])/SUM(CleanPOS[Units prepared])"],
]

/** @returns The build steps for the Lesson 5 student workbook. */
export default function Phase4Content() {
  return (
    <section className="max-w-4xl space-y-5">
      <h3 className="text-xl font-semibold">Build your checked weekend summary</h3>
      <p>Open the workbook for your assigned group. For individual practice, use the <a className="font-semibold underline" href={withBasePath("/resources/unit04-lesson05-student.xlsx")} download="Unit04_L05_Start.xlsx">Lesson 5 student starter</a>.</p>
      <p><a className="font-semibold underline" href={withBasePath("/resources/unit04-lesson05-tutorial.md")}>Download the workbook steps</a>.</p>

      <div className="space-y-2">
        <h4 className="font-semibold">1. Verify the records on Data</h4>
        <p>Find the final row and compare it with the matching weekend. Leave the raw table intact. On Analysis, check that the supplied eight numeric rows contain one copy of each weekend in order.</p>
      </div>
      <div className="space-y-2">
        <h4 className="font-semibold">2. Fill the Day column on Analysis</h4>
        <p>Enter the formula from Learn in C6. Fill through C13. Check the first and last labels against the Day text column on Data.</p>
      </div>
      <div className="space-y-3">
        <h4 className="font-semibold">3. Complete the summary on Analysis</h4>
        <p>Check that the clean table has eight numeric order counts. Check that total units prepared is greater than zero before you divide.</p>
        <div className="overflow-x-auto rounded-md border">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Summary cells and formulas on Analysis</caption>
            <thead className="bg-slate-100 text-slate-900">
              <tr><th scope="col" className="p-2">Cell</th><th scope="col" className="p-2">Measure</th><th scope="col" className="p-2">Formula</th></tr>
            </thead>
            <tbody>
              {summary.map(([cell, label, formula]) => (
                <tr key={cell} className="border-t">
                  <th scope="row" className="p-2">{cell}</th>
                  <td className="p-2">{label}</td>
                  <td className="p-2"><code className="break-all">{formula}</code></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>Format B21 as a percentage. Mean, median, and sample standard deviation describe the order counts. The waste rate uses the prepared and wasted unit totals.</p>
      </div>
    </section>
  )
}
