/** @returns A worked walkthrough of duplicate checks, text cleanup, and numeric checks. */
export default function Phase2Content() {
  return (
    <div className="max-w-4xl space-y-8">
      <section className="space-y-3">
        <h3 className="text-xl font-semibold">Keep the source and check the record</h3>
        <p><strong>Data</strong> contains the raw export in <code>RawPOS</code>. <strong>Analysis</strong> contains the clean records in <code>CleanPOS</code>. Each row represents one weekend.</p>
        <p>If a weekend appears twice, compare its day label, order count, units prepared, and units wasted. Keep one copy of a confirmed duplicate in <code>CleanPOS</code>. If the values differ, check the source before deciding which record to use.</p>
        <p>Record which row you excluded and why. Keep all raw rows so someone else can repeat the check.</p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Read the day label formula from the inside out</h3>
        <p>Here, the weekend number tells Excel which source row to read. Weekend 1 is the first data row in <code>RawPOS</code>. Weekend 8 is the eighth. Check that order before you fill the formula down.</p>
        <code className="block break-all rounded-md border bg-slate-50 p-3 text-sm text-slate-900">
          =PROPER(TRIM(INDEX(RawPOS[Day text],CleanPOS[[#This Row],[Weekend]])))
        </code>
        <ol className="list-decimal space-y-2 pl-6">
          <li><code className="break-all">CleanPOS[[#This Row],[Weekend]]</code> reads the weekend number on the current clean row.</li>
          <li><code>RawPOS[Day text]</code> refers to the full source column. <code>INDEX</code> uses the weekend number as a position in that column.</li>
          <li><code>TRIM</code> removes extra ordinary spaces. <code>PROPER</code> standardizes the capitalization of the day label.</li>
        </ol>
        <figure className="space-y-3 rounded-md border p-4">
          <figcaption className="font-semibold">Follow one label through the formula</figcaption>
          <div className="grid gap-2 text-sm sm:grid-cols-3">
            <div className="rounded bg-slate-100 p-3"><p className="font-medium">Read with INDEX</p><code>␣␣saturday␣</code></div>
            <div className="rounded bg-slate-100 p-3"><p className="font-medium">Remove extra spaces</p><code>saturday</code></div>
            <div className="rounded bg-blue-50 p-3"><p className="font-medium">Set the capitalization</p><code>Saturday</code></div>
          </div>
          <p className="text-sm">The ␣ symbol shows an ordinary space.</p>
        </figure>
        <p>If the source row order changes, this position-based lookup can read the wrong row. Check the source order and compare the completed Day column with <code>RawPOS</code>.</p>
      </section>

      <section className="space-y-3">
        <h3 className="text-xl font-semibold">Check the numbers before you summarize</h3>
        <p><code>=COUNT(CleanPOS[Orders])</code> counts numeric order entries. Compare the result with the number of clean weekends. If the count is lower, look for a blank or a number stored as text. Check the source value before you fill or convert it.</p>
        <p>Divide total units wasted by total units prepared. For example, suppose two weekends have 2 wasted units out of 40 prepared and 3 out of 160. The combined rate is (2 + 3) ÷ (40 + 160) = 2.5%. The totals account for the different preparation quantities.</p>
      </section>
    </div>
  )
}
