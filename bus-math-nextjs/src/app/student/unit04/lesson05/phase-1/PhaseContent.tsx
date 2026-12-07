/** @returns A planning problem that introduces the raw and clean data tables. */
export default function Phase1Content() {
  return (
    <section className="max-w-4xl space-y-4">
      <h3 className="text-2xl font-semibold">Can you trust the weekend records?</h3>
      <p>The café manager needs an order forecast for next weekend. The export shows nine rows for eight weekends. If a weekend appears twice, it gets extra weight in the analysis.</p>
      <p>Look at the last row and its possible match. What evidence would let you remove one row from the clean table?</p>
      <p>Start with the supplied weekend records. Finish with one checked row per weekend, clean day labels, and a summary for the forecast in Lesson 6.</p>
    </section>
  )
}
