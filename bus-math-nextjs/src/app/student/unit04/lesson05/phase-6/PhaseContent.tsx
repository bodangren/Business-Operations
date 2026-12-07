/** @returns The final workbook check and handoff to the forecast lesson. */
export default function Phase6Content() {
  return (
    <section className="max-w-4xl space-y-3">
      <h3 className="text-xl font-semibold">Check your workbook before you submit</h3>
      <ul className="list-disc space-y-2 pl-6">
        <li>Data still has nine raw rows. Analysis has one row for each of the eight weekends.</li>
        <li>All eight Day cells show Saturday. All eight order counts are numeric.</li>
        <li>The mean, median, and sample standard deviation use the order counts. The waste rate uses the total prepared quantity as its denominator.</li>
      </ul>
      <details className="rounded-md border p-3">
        <summary className="cursor-pointer font-semibold">Compare your results after you finish</summary>
        <p className="mt-2">The supplied records give a mean of 98 orders, a median of 98 orders, and a sample standard deviation of about 10.09 orders. The historical waste rate is 27 ÷ 912, or about 2.96%.</p>
      </details>
      <p>Submit the completed Analysis and one sentence that identifies the duplicate and the evidence for excluding it. Keep this workbook for reference when you start the forecast in Lesson 6.</p>
      <p className="text-sm"><a className="underline" href="https://www.youtube.com/watch?v=TKQ--deRcUM&amp;t=52s">Optional video on splitting text into columns</a>. The workbook uses the day label formula shown in Learn.</p>
    </section>
  )
}
