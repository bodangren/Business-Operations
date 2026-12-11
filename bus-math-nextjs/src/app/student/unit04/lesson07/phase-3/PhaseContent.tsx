/** @returns A guided audit of the planned waste calculation. */
export default function LessonContent() {
  return (
    <section className="max-w-4xl space-y-4">
      <h3 className="border-l-4 border-indigo-600 pl-3 text-2xl font-semibold tracking-tight">Trace one number with the class</h3>
      <p>Use the teacher’s completed workbook for this demonstration. Start with this claim. “Base has a planned waste rate of 2.50%.” Work back from the chart to the two plan inputs.</p>
      <ol className="list-decimal space-y-2 pl-6">
        <li>Find the <strong>Plan</strong> bar on the Dashboard. Its source is <code>Dashboard!E7</code>.</li>
        <li>Read the formula in E7. The name <code>PlanWasteRate</code> refers to <code>Forecasting!B9</code>.</li>
        <li>With Base selected, B9 reads the Base row in <code>Plans</code>. The cells <code>G7</code> and <code>F7</code> supply 3 wasted units and 120 prepared units. Divide 3 by 120 to confirm 2.50%.</li>
      </ol>
      <p>This is a plan estimate. The historical waste rate uses the past units in <code>CleanPOS</code>. Use the correct source for each bar.</p>
    </section>
  )
}
