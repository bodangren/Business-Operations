import PeerCritiqueForm from "@/components/exercises/PeerCritiqueForm"
import { CafeMilestone } from "../../CafeMilestone"

/** @returns The final café presentation, evidence trace and submission checklist. */
export default function LessonContent() {
  return (
    <CafeMilestone day={10} handoff="Submit the final workbook, notes or slides, and two peer reviews. Confirm that the submitted file opens and shows your final plan.">
      <section>
        <h4>Prepare the same file from Lessons 8 and 9</h4>
        <p>Open your revised workbook. Check that Forecasting B5 shows 9. Select the plan you will present in B6. Check the two chart titles, units and links. Match your notes to Recommendation B5:B13.</p>
        <p className="mt-2">You have 4–5 minutes. Speak to the café manager. Use your own figures.</p>
      </section>
      <section>
        <h4>Present your decision</h4>
        <ol>
          <li><strong>First minute.</strong> Name the plan. Describe the pattern in the eight weekends. Use one order z-score to explain a high or low observation.</li>
          <li><strong>Next two minutes.</strong> Show both charts. Cite forecast orders rounded up, available units and planned waste. Compare the three plans in B13. Explain the 3% limit and the service check.</li>
          <li><strong>Last one or two minutes.</strong> Trace one chart value. Explain a risk and the revision you made after feedback. If no plan meets both checks, explain the trade-off and the result of your proposed change.</li>
        </ol>
      </section>
      <figure className="rounded-md bg-sky-50 p-4 text-sky-950">
        <figcaption className="font-semibold">Trace the Historical bar back to the source</figcaption>
        <p className="my-2 font-mono text-sm">Dashboard E6 → Analysis B21 → CleanPOS F and D → RawPOS E and D</p>
        <p>Show how SUMPRODUCT gives more weight to weekends with more prepared units. Check the result with total wasted units divided by total prepared units for the eight unique weekends. Keep the duplicate out of both totals.</p>
      </figure>
      <section>
        <h4>Answer questions and review two other teams</h4>
        <p>Show the input or assumption behind your answer. For example, what happens if demand is one order above your available units?</p>
        <p className="mt-2">For each team, check one cited figure. Record the team, one strength and one specific improvement in your notes. Save the first review before you start the second.</p>
      </section>
      <PeerCritiqueForm projectTitle="Data‑Driven Café Final Presentation" unitNumber={4} />
    </CafeMilestone>
  )
}
