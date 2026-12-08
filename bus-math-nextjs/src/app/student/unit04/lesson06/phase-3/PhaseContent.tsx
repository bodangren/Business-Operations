/** @returns A guided plan comparison with a reveal for the High plan. */
export default function LessonContent() {
  return (
    <section className="max-w-4xl space-y-4">
      <h3 className="border-l-4 border-emerald-600 pl-3 text-2xl font-semibold tracking-tight">Compare the plans before you build</h3>
      <p><strong>Base.</strong> The forecast is 116.43 orders. The Base demand factor is 1.00. Round up to 117 for the service check. Base prepares 120 units and expects to waste 3. It has 117 units available and a waste rate of 2.50%. It meets both checks.</p>
      <p><strong>Your turn.</strong> In the practice copy, select High in <code>Forecasting!B6</code>. Predict the match count, prepared units, wasted units, and waste rate. Use the demand factor of 1.10 to find the rounded order estimate. Decide if the plan meets each check.</p>
      <details className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-emerald-950">
        <summary className="cursor-pointer font-semibold">Show the High plan check</summary>
        <p className="mt-3">One name matches. High prepares 132 units and expects to waste 5. The waste rate is 5 ÷ 132, or 3.79%. This is above the 3% target.</p>
        <p className="mt-2">Demand is about 128.07 orders after you multiply the forecast by 1.10. Round up to 129. High has 132 − 5 = 127 units available. There is a shortage risk.</p>
        <p className="mt-2">Explain why <code>COUNTIF</code> still returns 1 when you change the plan, even though the values from <code>SUMIF</code> change.</p>
      </details>
    </section>
  )
}
