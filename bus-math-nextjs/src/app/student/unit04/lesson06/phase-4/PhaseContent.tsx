import { withBasePath } from "@/lib/paths"

/** @returns The forecast and chart build steps for the Lesson 6 starter. */
export default function LessonContent() {
  return (
    <section className="max-w-4xl space-y-4">
      <h3 className="border-l-4 border-emerald-600 pl-3 text-2xl font-semibold tracking-tight">Build and test the dashboard</h3>
      <p>Open the workbook for your group. If you need a fresh copy, download <a className="font-semibold underline" href={withBasePath("/resources/unit04-lesson06-student.xlsx")} download="Unit04_L06_Start.xlsx">Unit04_L06_Start.xlsx</a>. Use the <a className="font-semibold underline" href={withBasePath("/resources/unit04-lesson06-tutorial.md")}>workbook tutorial</a> for the cell formulas.</p>
      <ol className="list-decimal space-y-3 pl-6">
        <li><strong>Build the Forecasting results.</strong> Keep the completed <code>Analysis</code> sheet. Use <code>B7</code> for the Weekend 9 trend forecast. With Base selected, check for about 116.43 orders in <code>B7</code> and <code>B8</code>, and 2.50% waste in <code>B9</code>. Add the waste and service checks in <code>B11:B12</code>.</li>
        <li><strong>Build the order line chart.</strong> In <code>Dashboard</code>, link <code>A6:B13</code> to the eight observed weekend numbers and order counts in <code>CleanPOS</code>. Select <code>A5:B13</code>, including the headers. Insert a line chart. Check that Weekend is the horizontal axis and Orders is the vertical axis.</li>
        <li><strong>Build the waste column chart.</strong> In <code>Dashboard</code>, link <code>E6:E8</code> to <code>HistoricalWaste</code>, <code>PlanWasteRate</code>, and <code>WasteTarget</code> in that order. Format the three cells as percentages. Select <code>D5:E8</code>, including the headers. Insert a column chart. Check for the Historical, Plan, and Target labels and a percentage axis.</li>
        <li><strong>Test the selector.</strong> Switch <code>Forecasting!B6</code> between Low, Base, and High. The Plan bar should show 1.85%, 2.50%, and 3.79%. The order line and the Historical and Target bars stay the same.</li>
      </ol>
      <p className="rounded-md border-l-4 border-amber-500 bg-amber-50 p-3 text-amber-950"><strong>Keep the eight history rows for this exercise.</strong> The forecast check and the order chart use these eight weekends. Weekend 9 is the forecast period. Keep the chart source ranges fixed.</p>
    </section>
  )
}
