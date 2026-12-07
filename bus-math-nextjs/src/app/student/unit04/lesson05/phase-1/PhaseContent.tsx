/** @returns A planning problem that introduces the raw and clean data tables. */
export default function Phase1Content() {
  return (
    <section className="grid items-center gap-6 rounded-xl bg-indigo-950 p-5 text-white sm:grid-cols-[1.4fr_1fr] sm:p-8">
      <div className="space-y-4">
        <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">Can you trust the weekend records?</h3>
        <p className="text-indigo-100">The café manager needs an order forecast. The export shows nine rows for eight weekends. A duplicate gives one weekend extra weight in the forecast.</p>
        <p className="border-l-2 border-amber-300 pl-3 font-medium text-white">What evidence would let you exclude a row from the clean table?</p>
      </div>
      <figure className="rounded-lg border border-indigo-400/40 bg-indigo-900/70 p-4 text-center">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
          <div><p className="text-4xl font-semibold tabular-nums">9</p><p className="text-sm text-indigo-100">raw rows</p></div>
          <span aria-hidden="true" className="text-2xl text-amber-300">→</span>
          <div><p className="text-4xl font-semibold tabular-nums text-emerald-200">8</p><p className="text-sm text-indigo-100">clean rows</p></div>
        </div>
        <figcaption className="mt-3 border-t border-indigo-400/40 pt-3 text-sm text-indigo-100">One checked record per weekend</figcaption>
      </figure>
    </section>
  )
}
