/** @returns Worked examples that introduce spread before the z-score. */
export default function Phase2Content() {
  return (
    <div className="max-w-4xl space-y-8">
      <section className="space-y-4">
        <h3 className="text-2xl font-semibold">Compare the spread</h3>
        <p>Last lesson, you used the mean to describe the center of a group of values. Two groups can have the same mean and different spreads.</p>
        <figure className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4 text-slate-900">
          <figcaption className="font-semibold">Cup sales over three days</figcaption>
          <div className="space-y-2">
            {[
              { name: "Shop A", counts: [98, 100, 102], color: "bg-blue-700" },
              { name: "Shop B", counts: [90, 100, 110], color: "bg-amber-700" },
            ].map(({ name, counts, color }) => (
              <div key={name} className="grid grid-cols-[4rem_1fr] items-center gap-2">
                <span className="text-sm font-medium">{name}</span>
                <div
                  role="img"
                  aria-label={name + " sold " + counts.join(", ") + " cups. Mean 100 cups."}
                  className="relative mx-3 h-14 border-b border-slate-400"
                >
                  <span aria-hidden="true" className="absolute inset-y-0 left-1/2 border-l border-dashed border-slate-400" />
                  {counts.map((count) => (
                    <span
                      key={count}
                      aria-hidden="true"
                      className="absolute bottom-1 flex -translate-x-1/2 flex-col items-center text-xs tabular-nums"
                      style={{ left: ((count - 90) / 20) * 100 + "%" }}
                    >
                      <span className={count === 100 ? "mb-4" : "mb-1"}>{count}</span>
                      <span className={`size-2.5 rounded-full ${color}`} />
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="text-sm">The mean is 100 cups for both shops. Shop B’s values are farther from the mean.</p>
        </figure>
        <p><strong>Standard deviation</strong> measures how spread out the values are around the mean. It uses the same units as the data. A larger standard deviation means more spread.</p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Calculate the sample standard deviation</h3>
        <p>Use Shop B’s three daily counts as a sample. Its mean is (90 + 100 + 110) ÷ 3 = 100 cups.</p>
        <ol className="list-decimal space-y-2 pl-6">
          <li><strong>Subtract the mean from each count.</strong> The differences are −10, 0, and +10 cups.</li>
          <li><strong>Square the differences and add them.</strong> The total is 100 + 0 + 100 = 200.</li>
          <li><strong>Divide by one less than the sample size.</strong> For three days, divide 200 by 2 to get 100.</li>
          <li><strong>Take the square root.</strong> The sample standard deviation is √100 = 10 cups.</li>
        </ol>
        <p>The same steps give Shop A a sample standard deviation of 2 cups. Both samples have a mean of 100 cups, but their spreads differ.</p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Measure distance in standard deviations</h3>
        <p>Suppose Shop B sells 130 cups on another day. The reference mean is 100 cups. The reference standard deviation is 10 cups. The new count is 30 cups above the mean. That is three steps of 10 cups.</p>
        <figure className="space-y-2 rounded-lg border border-slate-200 bg-slate-50 p-4 text-slate-900">
          <figcaption className="font-semibold">Three steps of one standard deviation</figcaption>
          <div role="img" aria-label="Number line from 100 to 130 cups with three steps of 10 cups. The z-score is 3.">
            <div aria-hidden="true" className="grid grid-cols-4 text-center text-sm tabular-nums">
              {[100, 110, 120, 130].map((count) => (
                <div key={count} className="flex flex-col items-center gap-1 border-b border-slate-400 pb-2">
                  {count}<span className="size-2 rounded-full bg-blue-700" />
                </div>
              ))}
            </div>
            <div aria-hidden="true" className="mx-[12.5%] mt-2 grid grid-cols-3 text-center text-xs font-medium text-blue-900">
              <span>+10 cups</span><span>+10 cups</span><span>+10 cups</span>
            </div>
          </div>
        </figure>
        <p>A <strong>z-score</strong> measures the distance from the reference mean in standard deviations. Subtract the reference mean from the value. Divide by the reference standard deviation.</p>
        <p className="font-mono">z = (value − reference mean) ÷ reference standard deviation</p>
        <p>For 130 cups, z = (130 − 100) ÷ 10 = +3. A positive score is above the mean. A negative score is below it. A score of zero is at the mean. If the reference standard deviation is zero, the z-score is undefined.</p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Use the cutoff to flag a value</h3>
        <p>Flag a value for review if its z-score is below −2 or above +2. A score of exactly −2 or +2 is on the boundary. The rule flags +3 because its distance from zero is greater than 2.</p>
        <figure className="space-y-2 rounded-lg border border-slate-200 bg-slate-50 p-4 text-slate-900">
          <figcaption className="font-semibold">Review cutoff on the z-score scale</figcaption>
          <div className="grid grid-cols-7 text-center text-sm font-medium tabular-nums">
            {["−3", "−2", "−1", "0", "+1", "+2", "+3"].map((score, index) => (
              <span key={score} className={`border-y border-slate-300 py-2 ${index === 0 || index === 6 ? "bg-amber-100" : "bg-blue-100"}`}>
                {score}
              </span>
            ))}
          </div>
          <p className="text-sm">The blue band includes both boundaries. The rule flags scores beyond the band, such as −3 and +3.</p>
        </figure>
        <p>Use ±2 as a review rule. The proportion flagged depends on the data. Check the receipt or another source before you keep, correct, or remove a value.</p>
        <div className="space-y-2 border-l-4 border-blue-600 pl-4">
          <h4 className="font-semibold">Check two transactions</h4>
          <p>Earlier transactions have a reference mean of $12.50 and a standard deviation of $8.25. A $127.50 order has z = (127.50 − 12.50) ÷ 8.25 ≈ +13.94. Flag it. If the receipt confirms catering, keep the order and record the reason.</p>
          <p>A $0.05 transaction has z = (0.05 − 12.50) ÷ 8.25 ≈ −1.51. It falls within the cutoff. Check the menu and receipt because the price is unusually low for this café.</p>
        </div>
      </section>
    </div>
  )
}
