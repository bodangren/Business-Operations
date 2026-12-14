/** @returns The five guided workbook steps and their checkpoints. */
export default function LessonContent() {
  return (
    <div className="max-w-4xl space-y-8">
      <h3 className="border-l-4 border-emerald-600 pl-3 text-2xl font-semibold tracking-tight">Build the complete rehearsal</h3>

      <section id="rehearsal-data" className="scroll-mt-24 space-y-3">
        <h4 className="text-lg font-semibold">1. Data — Check the source</h4>
        <p>Compare the last record in <code>RawPOS</code>, <code>A14:E14</code>, with the eight rows above it. Find the same weekend number. Then compare orders, day text, units prepared, and units wasted. Leave both copies in Data. Keep only one copy in Analysis.</p>
        <p className="rounded-md bg-indigo-50 p-3 text-indigo-950"><strong>Checkpoint.</strong> Row 14 matches row 8 for Weekend 3. Keep all nine records on Data. Use the eight unique records in Analysis.</p>
      </section>

      <section id="rehearsal-analysis" className="scroll-mt-24 space-y-3">
        <h4 className="text-lg font-semibold">2. Analysis — Import, clean, and summarize</h4>
        <ol className="list-decimal space-y-2 pl-6">
          <li>Copy <code>Data!A6:E13</code> after you confirm the duplicate. These eight rows contain all five fields. Select <code>Analysis!A6</code> and use <strong>Paste Values</strong>. Keep the headers in row 5. Check that <code>CleanPOS</code> contains Weekends 1–8 once each.</li>
          <li>Replace the pasted day text in <code>C6</code> with the formula in the tutorial. <code>INDEX</code> reads the source day for the current weekend. <code>TRIM</code> removes extra spaces and <code>PROPER</code> sets the capitalization. Fill the formula through <code>C13</code>. Check for <strong>Saturday</strong> in each row. Keep the first eight source rows in weekend order.</li>
          <li>In <code>B16:B17</code>, use <code>COUNT</code> on the two Weekend columns. In <code>B18:B20</code>, use <code>AVERAGE</code>, <code>MEDIAN</code>, and <code>STDEV.S</code> on <code>CleanPOS[Orders]</code>. Confirm that there are eight numeric order values first.</li>
          <li>In <code>B21</code>, divide the total wasted units by the total prepared units. Use the eight clean records. Check that the prepared total is positive and format B21 as a percentage.</li>
        </ol>
        <p className="rounded-md bg-indigo-50 p-3 text-indigo-950"><strong>Checkpoint.</strong> Both the mean and the median are 98 orders. The sample standard deviation is about 10.09 orders. The historical waste rate is 27 ÷ 912, or about 2.96%.</p>
      </section>

      <section id="rehearsal-forecasting" className="scroll-mt-24 space-y-3">
        <h4 className="text-lg font-semibold">3. Forecasting — Test the plans</h4>
        <ol className="list-decimal space-y-2 pl-6">
          <li>Check that <code>B5</code> contains 9 and <code>B10</code> contains 3%. Select Base in <code>B6</code>. In <code>B7</code>, use <code>FORECAST.LINEAR</code> with <code>NextWeekend</code>, <code>CleanPOS[Orders]</code>, and <code>CleanPOS[Weekend]</code> in that order.</li>
          <li>Use <code>COUNTIF</code> to check for one match in <code>Plans[Scenario]</code>. Use <code>SUMIF</code> to read the selected row. In <code>B8</code>, multiply trend orders by the selected demand factor. In <code>B9</code>, divide planned waste by planned prepared units.</li>
          <li>In <code>B11</code>, compare B9 with the 3% waste target. In <code>B12</code>, subtract the planned wasted units from the planned prepared units. Compare the available units with the scenario demand rounded up. Display a warning if the inputs are invalid.</li>
        </ol>
        <p className="rounded-md bg-indigo-50 p-3 text-indigo-950"><strong>Checkpoint.</strong> The trend forecast is about 116.43 orders. Base needs 117 whole units and has 120 − 3 = 117 units available. Its waste rate is 2.50%. Base meets both checks.</p>
      </section>

      <section id="rehearsal-dashboard" className="scroll-mt-24 space-y-3">
        <h4 className="text-lg font-semibold">4. Dashboard — Build and test two charts</h4>
        <ol className="list-decimal space-y-2 pl-6">
          <li>Link <code>A6:B13</code> to the weekend numbers and order counts in <code>CleanPOS</code>. Use the <code>INDEX</code> examples in the tutorial. Select <code>A5:B13</code> with the headers. Insert a line chart. Use Weekend for the horizontal labels and Orders for the series. Add a title and check for Weekends 1–8.</li>
          <li>Link <code>E6:E8</code> to <code>HistoricalWaste</code>, <code>PlanWasteRate</code>, and <code>WasteTarget</code> in that order. Format the cells as percentages. Select <code>D5:E8</code> with the headers and insert a column chart. Add a title. Check that the vertical axis shows percentages.</li>
          <li>Select each plan in <code>Forecasting!B6</code>. Watch the Plan bar. Check that the line chart and the Historical and Target bars stay the same. Keep the chart ranges fixed.</li>
        </ol>
        <p className="rounded-md bg-indigo-50 p-3 text-indigo-950"><strong>Checkpoint.</strong> The Base Plan bar shows 2.50%. It is below the 3% Target bar. Weekend 9 is the forecast period. The order chart shows the eight observed weekends.</p>
      </section>

      <section id="rehearsal-recommendation" className="scroll-mt-24 space-y-3">
        <h4 className="text-lg font-semibold">5. Recommendation — Use the results to make a decision</h4>
        <ol className="list-decimal space-y-2 pl-6">
          <li>Use the selector to test Low, Base, and High. In <code>B13</code>, record the waste rate, waste check, and service check for each plan.</li>
          <li>In <code>B5</code>, recommend a plan and name Weekend 9. In <code>B7</code>, give the plan’s waste rate, the rounded demand, and the available units. If two plans pass, use their assumptions to explain your choice. If no plan passes, explain a trade-off and state what you would change and test again.</li>
          <li>In <code>B9</code>, give one reason actual demand could differ. In <code>B11</code>, write a trace for your evidence. For a planned waste rate, use <code>Dashboard!E7</code>, <code>Forecasting!B9</code>, and the selected row of <code>Plans</code>. For the trend forecast, trace <code>Forecasting!B7</code> through <code>CleanPOS</code> to the matching weekend and order records in <code>RawPOS</code>. Set the selector to the plan you cite.</li>
        </ol>

        <details className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-emerald-950">
          <summary className="cursor-pointer font-semibold">Show the three plan results</summary>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-96 text-left text-sm">
              <caption className="sr-only">Weekend 9 rehearsal results</caption>
              <thead className="border-b border-emerald-300">
                <tr><th scope="col" className="p-2">Plan</th><th scope="col" className="p-2 text-right">Units needed</th><th scope="col" className="p-2 text-right">Units available</th><th scope="col" className="p-2 text-right">Waste rate</th><th scope="col" className="p-2">Checks</th></tr>
              </thead>
              <tbody className="divide-y divide-emerald-200 tabular-nums">
                <tr><th scope="row" className="p-2">Low</th><td className="p-2 text-right">105</td><td className="p-2 text-right">106</td><td className="p-2 text-right">1.85%</td><td className="p-2">At target. Enough units.</td></tr>
                <tr><th scope="row" className="p-2">Base</th><td className="p-2 text-right">117</td><td className="p-2 text-right">117</td><td className="p-2 text-right">2.50%</td><td className="p-2">At target. Enough units.</td></tr>
                <tr><th scope="row" className="p-2">High</th><td className="p-2 text-right">129</td><td className="p-2 text-right">127</td><td className="p-2 text-right">3.79%</td><td className="p-2">Above target. Shortage risk.</td></tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3"><strong>Example decision.</strong> Test Base if you expect demand close to the trend forecast. It meets both checks. It has no spare units above the rounded demand estimate. An event could cause a shortage.</p>
        </details>
      </section>
    </div>
  )
}
