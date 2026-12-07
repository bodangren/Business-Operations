/** @returns A worked walkthrough of duplicate checks, text cleanup, and numeric checks. */
export default function Phase2Content() {
  return (
    <div className="max-w-4xl space-y-9">
      <section className="space-y-4">
        <h3 className="border-l-4 border-indigo-600 pl-3 text-2xl font-semibold tracking-tight">Keep the source and check the record</h3>
        <p>Each row represents one weekend. If a weekend appears twice, compare the day label, orders, units prepared, and units wasted. Keep one copy of a confirmed duplicate in the clean table. If any value differs, check the source before you choose a row.</p>
        <figure className="space-y-3 rounded-xl border border-indigo-200 bg-indigo-50 p-4 text-slate-900 sm:p-5">
          <figcaption className="font-semibold text-indigo-950">How a record moves from Data to Analysis</figcaption>
          <ol className="grid items-stretch gap-2 sm:grid-cols-[1fr_auto_1fr_auto_1fr]">
            <li className="rounded-lg border border-indigo-200 bg-white p-3">
              <p className="font-semibold">Data</p>
              <code className="text-sm text-indigo-800">RawPOS</code>
              <p className="mt-2 text-sm">Keep all nine rows.</p>
            </li>
            <li aria-hidden="true" className="self-center text-center font-bold text-indigo-700"><span className="sm:hidden">↓</span><span className="hidden sm:inline">→</span></li>
            <li className="rounded-lg border border-amber-200 bg-amber-50 p-3">
              <p className="font-semibold text-amber-950">Compare rows</p>
              <p className="mt-2 text-sm">Check each field. Record your reason for excluding a copy.</p>
            </li>
            <li aria-hidden="true" className="self-center text-center font-bold text-indigo-700"><span className="sm:hidden">↓</span><span className="hidden sm:inline">→</span></li>
            <li className="rounded-lg border border-emerald-200 bg-emerald-50 p-3">
              <p className="font-semibold text-emerald-950">Analysis</p>
              <code className="text-sm text-emerald-800">CleanPOS</code>
              <p className="mt-2 text-sm">Check one row per weekend.</p>
            </li>
          </ol>
        </figure>
      </section>

      <section className="space-y-4">
        <h3 className="border-l-4 border-indigo-600 pl-3 text-2xl font-semibold tracking-tight">Read the day label formula from the inside out</h3>
        <p>The current row in <code className="text-indigo-800 dark:text-indigo-200">CleanPOS</code> gives the weekend number. <code>INDEX</code> uses that number to read the corresponding position in <code>RawPOS[Day text]</code>.</p>
        <code className="block break-all rounded-lg bg-indigo-950 px-4 py-3 text-sm leading-relaxed text-indigo-50">
          =PROPER(TRIM(INDEX(RawPOS[Day text],CleanPOS[[#This Row],[Weekend]])))
        </code>
        <figure className="space-y-3 rounded-xl border border-indigo-200 bg-white p-4 text-slate-900 sm:p-5">
          <figcaption className="font-semibold text-indigo-950">Follow one label through the formula</figcaption>
          <div className="grid items-stretch gap-2 sm:grid-cols-[1fr_auto_1fr_auto_1fr]">
            <div className="min-w-0 rounded-lg bg-indigo-50 p-3"><p className="text-sm font-semibold text-indigo-950">INDEX</p><code aria-label="saturday with spaces" className="text-base">␣␣saturday␣</code><p className="mt-2 text-sm">Read the source row.</p></div>
            <span aria-hidden="true" className="self-center text-center font-bold text-indigo-700"><span className="sm:hidden">↓</span><span className="hidden sm:inline">→</span></span>
            <div className="min-w-0 rounded-lg bg-amber-50 p-3"><p className="text-sm font-semibold text-amber-950">TRIM</p><code className="text-base">saturday</code><p className="mt-2 text-sm">Remove extra spaces.</p></div>
            <span aria-hidden="true" className="self-center text-center font-bold text-indigo-700"><span className="sm:hidden">↓</span><span className="hidden sm:inline">→</span></span>
            <div className="min-w-0 rounded-lg bg-emerald-50 p-3"><p className="text-sm font-semibold text-emerald-950">PROPER</p><code className="text-base">Saturday</code><p className="mt-2 text-sm">Set the capitalization.</p></div>
          </div>
          <p className="text-sm text-slate-700">The ␣ symbol shows an ordinary space.</p>
        </figure>
        <p className="rounded-md border-l-4 border-amber-500 bg-amber-50 p-3 text-sm text-amber-950"><strong>Check the source order.</strong> This lookup assumes Weekend 1 is in the first data row, Weekend 2 is in the second, and so on.</p>
      </section>

      <section className="space-y-4">
        <h3 className="border-l-4 border-indigo-600 pl-3 text-2xl font-semibold tracking-tight">Check the numbers before you summarize</h3>
        <p><code>=COUNT(CleanPOS[Orders])</code> counts numeric order entries. If its result is below the clean weekend count, look for blanks or numbers stored as text. Check the source before you fill or convert a value.</p>
        <figure className="grid gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-950 sm:grid-cols-[1fr_auto] sm:items-center sm:p-5">
          <div>
            <figcaption className="font-semibold">Combine two weekends by using the totals</figcaption>
            <p className="mt-2 text-sm">The café wastes 2 of 40 units in one weekend and 3 of 160 in the next.</p>
            <p className="mt-1 text-sm">Add the wasted units and the prepared units separately.</p>
          </div>
          <div className="rounded-lg border border-emerald-200 bg-white p-3 text-center">
            <p className="border-b border-emerald-700 pb-1 font-mono">2 + 3 wasted</p>
            <p className="pt-1 font-mono">40 + 160 prepared</p>
            <p className="mt-2 text-xl font-semibold tabular-nums">2.5% waste</p>
          </div>
        </figure>
      </section>
    </div>
  )
}
