/** @returns The workbook flow diagram and the steps for reading one plan. */
export default function LessonContent() {
  return (
    <div className="max-w-4xl space-y-8">
      <section className="space-y-4">
        <h3 className="border-l-4 border-indigo-600 pl-3 text-2xl font-semibold tracking-tight">From weekend data to a decision</h3>
        <p>Use eight past weekends to estimate orders for Weekend 9. Then test whether the selected plan has enough units and meets the 3% waste target.</p>

        <figure aria-labelledby="lesson06-workbook-flow" className="rounded-xl border border-slate-300 bg-slate-50 p-4 text-slate-950 sm:p-5">
          <figcaption id="lesson06-workbook-flow" className="mb-3 font-semibold">How data moves to the dashboard</figcaption>
          <div className="grid items-stretch gap-2 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)]">
            <div className="space-y-3 rounded-lg border border-indigo-200 bg-indigo-50 p-3">
              <p className="font-semibold text-indigo-950">Workbook inputs</p>
              <p className="text-sm"><code>CleanPOS</code> supplies the weekend numbers, observed orders, and data for the historical waste rate.</p>
              <p className="border-t border-indigo-200 pt-3 text-sm"><code>Plans</code> supplies the demand factor, units prepared, and units wasted for each plan.</p>
            </div>
            <span aria-hidden="true" className="self-center text-center font-bold text-indigo-700"><span className="md:hidden">↓</span><span className="hidden md:inline">→</span></span>
            <div className="space-y-3 rounded-lg border border-amber-200 bg-amber-50 p-3">
              <p className="font-semibold text-amber-950">Forecasting</p>
              <p className="text-sm">Use <code>FORECAST.LINEAR</code> to estimate orders for Weekend 9.</p>
              <p className="border-t border-amber-200 pt-3 text-sm">Check the selected name with <code>COUNTIF</code>. Read its values with <code>SUMIF</code>. Test waste and service.</p>
            </div>
            <span aria-hidden="true" className="self-center text-center font-bold text-emerald-800"><span className="md:hidden">↓</span><span className="hidden md:inline">→</span></span>
            <div className="space-y-3 rounded-lg border border-emerald-200 bg-emerald-50 p-3">
              <p className="font-semibold text-emerald-950">Dashboard</p>
              <p className="text-sm">The line chart shows observed orders from <code>CleanPOS</code> for Weekends 1–8.</p>
              <p className="border-t border-emerald-200 pt-3 text-sm">The column chart shows historical waste, the selected plan’s waste rate, and the 3% target.</p>
            </div>
          </div>
        </figure>

        <p>The forecast formula uses three inputs in this order. Use the next weekend number first, the known order counts second, and the matching weekend numbers third.</p>
        <code className="block rounded-md bg-slate-950 p-3 text-sm leading-relaxed text-slate-100 [overflow-wrap:anywhere]">
          =FORECAST.LINEAR(NextWeekend,CleanPOS[Orders],CleanPOS[Weekend])
        </code>
        <dl className="grid gap-3 text-sm sm:grid-cols-3">
          <div><dt className="font-semibold"><code>NextWeekend</code></dt><dd>The name for <code>Forecasting!B5</code>. It contains 9.</dd></div>
          <div><dt className="font-semibold"><code>CleanPOS[Orders]</code></dt><dd>The full data column of order counts.</dd></div>
          <div><dt className="font-semibold"><code>CleanPOS[Weekend]</code></dt><dd>The full data column of weekend numbers. Each number pairs with the order count on the same row.</dd></div>
        </dl>
      </section>

      <section className="space-y-4">
        <h3 className="border-l-4 border-indigo-600 pl-3 text-2xl font-semibold tracking-tight">Read one plan with COUNTIF and SUMIF</h3>
        <p>In a practice copy of the workbook, select <strong>Base</strong> in <code>Forecasting!B6</code>. The workbook name <code>ScenarioChoice</code> refers to that cell. Add a blank sheet in the practice copy and enter the formulas below.</p>
        <ol className="space-y-3">
          <li className="rounded-lg border border-slate-300 p-3 sm:p-4">
            <p className="font-semibold">1. Count the matching names in A1</p>
            <code className="my-2 block rounded-md bg-slate-950 p-3 text-sm text-slate-100 [overflow-wrap:anywhere]">=COUNTIF(Plans[Scenario],ScenarioChoice)</code>
            <p><code>Plans[Scenario]</code> is the column to search. <code>ScenarioChoice</code> supplies the name to match. The result is <strong>1</strong> for Base.</p>
            <p className="mt-2 text-sm">A result of 0 means the name is missing. A result above 1 means the name appears more than once. Correct the input before you use the plan.</p>
          </li>
          <li className="rounded-lg border border-slate-300 p-3 sm:p-4">
            <p className="font-semibold">2. Read the prepared units in A2</p>
            <code className="my-2 block rounded-md bg-slate-950 p-3 text-sm text-slate-100 [overflow-wrap:anywhere]">=SUMIF(Plans[Scenario],ScenarioChoice,Plans[Plan prepared])</code>
            <p>The first two inputs are the same as in <code>COUNTIF</code>. The third input gives the column to add. With one match, Excel returns the prepared units from that row. Base returns <strong>120 units</strong>.</p>
          </li>
          <li className="rounded-lg border border-slate-300 p-3 sm:p-4">
            <p className="font-semibold">3. Read the wasted units in A3</p>
            <code className="my-2 block rounded-md bg-slate-950 p-3 text-sm text-slate-100 [overflow-wrap:anywhere]">=SUMIF(Plans[Scenario],ScenarioChoice,Plans[Plan waste])</code>
            <p>Change the third input to the <code>Plan waste</code> column. The Base result is <strong>3 units</strong>. Use <code>Plans[Demand factor]</code> as the third input when you need the demand factor. Base has a factor of 1.00.</p>
          </li>
          <li className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-emerald-950 sm:p-4">
            <p className="font-semibold">4. Calculate the waste rate in A4</p>
            <code className="my-2 block rounded-md bg-slate-950 p-3 text-sm text-slate-100 [overflow-wrap:anywhere]">=IF(OR(A1&lt;&gt;1,A2&lt;=0),NA(),A3/A2)</code>
            <p>Format A4 as a percentage. For Base, 3 ÷ 120 gives <strong>2.50%</strong>. The formula returns <code>#N/A</code> if the match count is wrong or the prepared quantity is zero or less.</p>
          </li>
        </ol>
        <p>In the real dashboard build, use these checks in <code>Forecasting</code>. The starter already has the selector and the <code>Plans</code> table.</p>
      </section>
    </div>
  )
}
