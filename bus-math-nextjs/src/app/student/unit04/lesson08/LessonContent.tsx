import { cafeFiles } from "@/data/unit04-project"
import { withBasePath } from "@/lib/paths"
import { CafeMilestone, FormulaGuide } from "../CafeMilestone"

/** @returns The assigned files and the steps for the first project checkpoint. */
export default function LessonContent() {
  return (
    <CafeMilestone day={8} handoff="Submit your workbook with Analysis complete. Keep this file for Lessons 9 and 10.">
      <section>
        <h4>Open one file for your group</h4>
        <p>Use your assigned shared copy. If you need a starter, select your group below. Keep the file name and save it in your group folder. If you lose work, check version history before you download a fresh copy.</p>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {cafeFiles.map(file => (
            <li key={file}>
              <a className="block rounded-md border border-teal-600 px-3 py-2 text-sm font-semibold underline [overflow-wrap:anywhere] hover:bg-teal-50 hover:text-teal-950" href={withBasePath("/resources/" + file)} download={file}>{file}</a>
            </li>
          ))}
        </ul>
      </section>
      <figure aria-label="How the five sheets connect">
        <figcaption className="mb-2 font-semibold">Follow the evidence through the five sheets</figcaption>
        <div className="flex flex-col gap-2 text-center text-sm sm:flex-row">
          {["Data", "Analysis", "Forecasting", "Dashboard", "Recommendation"].map((label, index) => (
            <div key={label} className="flex flex-1 items-center justify-center gap-2">
              {index > 0 && <span className="hidden sm:inline" aria-hidden="true">→</span>}
              <span className={index < 2 ? "rounded bg-teal-700 p-2 font-semibold text-white" : "rounded bg-muted p-2"}>{label}</span>
            </div>
          ))}
        </div>
      </figure>
      <section>
        <h4>Check the source before you import</h4>
        <ol>
          <li>On Recommendation, write the business question in B5 and one risk in B9. Each order needs one unit. The synthetic records support a waste and service decision. Profit and staffing calculations require additional data.</li>
          <li>On Data, compare all five fields of row 14 with the earlier rows. Record the repeated weekend and both row numbers in Recommendation B11. Keep all nine RawPOS records.</li>
          <li>Check that the first eight source rows contain Weekends 1–8 in order. INDEX uses a position. Sorting RawPOS can change the record it returns.</li>
          <li>Start with an empty CleanPOS table in Analysis A6:G13. Enter 1 through 8 in A6:A13. Use the classroom formulas below to import the other fields. Fill each formula through row 13.</li>
        </ol>
        <FormulaGuide rows={[
          ["B6", "Orders", "=INDEX(RawPOS[Orders],CleanPOS[[#This Row],[Weekend]])"],
          ["C6", "Day", "=PROPER(TRIM(INDEX(RawPOS[Day text],CleanPOS[[#This Row],[Weekend]])))"],
          ["D6", "Units prepared", "=INDEX(RawPOS[Units prepared],CleanPOS[[#This Row],[Weekend]])"],
          ["E6", "Units wasted", "=INDEX(RawPOS[Units wasted],CleanPOS[[#This Row],[Weekend]])"],
        ]} />
      </section>
      <section>
        <h4>Calculate the summary before the z-scores</h4>
        <p>Check the order, prepared and wasted values against Data. Check that each day reads Saturday. Use the names already in the file.</p>
        <FormulaGuide rows={[
          ["B16", "Raw records", "=COUNT(RawPOS[Weekend])"],
          ["B17", "Clean records", "=COUNT(CleanPOS[Weekend])"],
          ["B18", "Mean orders", '=IF(COUNT(CleanPOS[Orders])=CleanCount,AVERAGE(CleanPOS[Orders]),NA())'],
          ["B19", "Median orders", '=IF(COUNT(CleanPOS[Orders])=CleanCount,MEDIAN(CleanPOS[Orders]),NA())'],
          ["B20", "Sample SD", '=IF(COUNT(CleanPOS[Orders])=CleanCount,STDEV.S(CleanPOS[Orders]),NA())'],
          ["F6", "Weekly Waste Rate", "=CleanPOS[[#This Row],[Units wasted]]/CleanPOS[[#This Row],[Units prepared]]"],
          ["G6", "Order z-score", "=(CleanPOS[[#This Row],[Orders]]-MeanOrders)/SDOrders"],
          ["B21", "Historical waste", "=SUMPRODUCT(CleanPOS[Weekly Waste Rate],CleanPOS[Units prepared])/SUM(CleanPOS[Units prepared])"],
        ]} />
        <p className="mt-3">Confirm 9 raw and 8 clean records. Fill F6:G6 down to row 13 before you enter B21. Use percentages for F and B21. Keep full precision. Check for missing values, zero prepared units or zero standard deviation before you divide.</p>
        <p className="mt-2">A positive z-score means orders were above the mean. Keep the parentheses around the difference. Explain one weekend in B7 on Recommendation. Check the source before you reject an unusual value.</p>
        <details className="mt-3">
          <summary className="cursor-pointer font-semibold text-teal-800 dark:text-teal-300">Why does the larger weekend count more?</summary>
          <p>Suppose the café wastes 2 of 50 units and 3 of 150 units. The rates are 4% and 2%. SUMPRODUCT multiplies each rate by the units prepared. It gives 2 + 3 = 5 wasted units. The combined rate is 5 ÷ 200 = 2.50%. A simple average gives both weekends equal weight and returns 3%.</p>
        </details>
      </section>
    </CafeMilestone>
  )
}
