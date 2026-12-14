import PeerCritiqueForm from "@/components/exercises/PeerCritiqueForm"
import { CafeMilestone, FormulaGuide } from "../../CafeMilestone"

/** @returns The forecast, dashboard, evidence and peer revision checkpoint. */
export default function LessonContent() {
  return (
    <CafeMilestone day={9} handoff="Submit the same workbook and your revision note. Use this file again in Lesson 10.">
      <section>
        <h4>Forecast Weekend 9</h4>
        <p>Open your saved Lesson 8 file. Check the eight weekends in Analysis. Keep the original Plans table. On Forecasting, check that B5 is 9 and B10 is 3%. Choose Base in B6. Check that the name appears once in Plans and that all three rows have valid numbers.</p>
        <details className="mt-3">
          <summary className="cursor-pointer font-semibold text-teal-800 dark:text-teal-300">Review the classroom formulas for B7 to B12</summary>
          <FormulaGuide rows={[
            ["B7", "Trend orders", "=FORECAST.LINEAR(NextWeekend,CleanPOS[Orders],CleanPOS[Weekend])"],
            ["B8", "Scenario orders", "=TrendOrders*SUMIF(Plans[Scenario],ScenarioChoice,Plans[Demand factor])"],
            ["B9", "Planned waste", "=SUMIF(Plans[Scenario],ScenarioChoice,Plans[Plan waste])/SUMIF(Plans[Scenario],ScenarioChoice,Plans[Plan prepared])"],
            ["B11", "Waste check", '=IF(ISERROR(PlanWasteRate),"Check inputs",IF(PlanWasteRate<=WasteTarget,"At target","Above target"))'],
            ["B12", "Service check", '=IF(SUMIF(Plans[Scenario],ScenarioChoice,Plans[Plan prepared])-SUMIF(Plans[Scenario],ScenarioChoice,Plans[Plan waste])>=ROUNDUP(ScenarioOrders,0),"Enough units","Shortage risk")'],
          ]} />
        </details>
        <p className="mt-3">B7 gives the trend forecast. B8 applies the plan’s demand factor. Keep both values at full precision. Use ROUNDUP only for whole orders in the service check. Stop and check the inputs if a value is missing or prepared units are zero.</p>
      </section>
      <section>
        <h4>Build both charts on Dashboard</h4>
        <ol>
          <li>Enter <code>=INDEX(CleanPOS[Weekend],1)</code> in A6 and <code>=INDEX(CleanPOS[Orders],1)</code> in B6. Change the position from 1 to 8 through row 13. Check the last pair against Analysis.</li>
          <li>Select A5:B13. Insert a line chart titled <strong>Orders by weekend</strong>. Use Weekends 1–8 as the horizontal labels and Orders as the single series.</li>
          <li>Link E6 to <code>=HistoricalWaste</code>, E7 to <code>=PlanWasteRate</code> and E8 to <code>=WasteTarget</code>. Show two decimal places as percentages. Check E6 against Analysis B21 and E8 against Forecasting B10.</li>
          <li>Select D5:E8. Insert a clustered column chart titled <strong>Waste rates (%)</strong>. Change B6 on Forecasting. Check that the Plan bar follows E7. The Historical and Target bars must stay fixed.</li>
        </ol>
      </section>
      <section>
        <h4>Test Low, Base and High</h4>
        <p>Record each plan’s waste rate and both checks in Recommendation B13 before you change the selector. Use each plan’s own demand factor.</p>
        <figure className="my-3 grid gap-3 sm:grid-cols-2" aria-label="Two checks for each plan">
          <div className="rounded-md bg-sky-50 p-3 text-sky-950"><strong>Waste</strong><p>Waste ÷ prepared ≤ 3%</p><p>Exactly 3% passes.</p></div>
          <div className="rounded-md bg-teal-50 p-3 text-teal-950"><strong>Service</strong><p>Prepared − waste ≥ orders rounded up</p><p>Exactly enough units passes.</p></div>
        </figure>
        <p>For example, 100 prepared units and 3 wasted units give 3% waste. That leaves 97 units. Demand of 97.1 orders requires 98 units. The plan passes waste and falls short by one unit.</p>
        <p className="mt-2">If two plans pass, explain which demand assumption fits your history. If none passes, describe the trade-off. Test a justified change in a temporary copy. Record the result in your notes and keep the three original cases.</p>
      </section>
      <section>
        <h4>Rehearse with another team</h4>
        <p>Set the selector to the plan you will discuss. Update B5 with your decision. Add forecast orders, available units and waste rate to B7. Explain a limit in B9. Keep the source check in B11 and add a chart trace.</p>
        <p className="mt-2">Rehearse for 4–5 minutes. Ask a peer to check one figure and name one strength and one change. Make the change and record the revision in your presentation notes.</p>
      </section>
      <PeerCritiqueForm projectTitle="Data‑Driven Café Prototype" unitNumber={4} />
    </CafeMilestone>
  )
}
