import type { ReactNode } from "react"
import { cafeProject, cafeQuestion } from "@/data/unit04-project"

/**
 * Show the common decision and scoring rules for each café milestone.
 * @param props The lesson number, work instructions and handoff.
 * @returns The assigned milestone with its evidence checklist.
 */
export function CafeMilestone({ day, children, handoff }: { day: 8 | 9 | 10; children: ReactNode; handoff: string }) {
  const step = cafeProject.milestones[day - 8]
  return (
    <div className="space-y-6 leading-relaxed [&_h4]:mb-2 [&_h4]:text-lg [&_h4]:font-semibold [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6">
      <header className="border-l-4 border-teal-600 bg-teal-50 px-4 py-3 text-teal-950 dark:bg-teal-950 dark:text-teal-50">
        <h3 className="text-xl font-bold">{step.title}</h3>
        <p>{cafeQuestion}</p>
        <p className="mt-1 text-sm">{step.description}</p>
      </header>
      {children}
      <section className="border-l-4 border-amber-500 bg-amber-50 p-4 text-amber-950 dark:bg-amber-950 dark:text-amber-50">
        <h4>Check your work</h4>
        {step.criteria.map(item => <p key={item}>{item}</p>)}
        <p className="mt-2 font-semibold">{handoff}</p>
      </section>
      <details className="border-y py-3">
        <summary className="cursor-pointer font-semibold">Project rubric · 100 points</summary>
        <dl className="mt-3 space-y-3">
          {cafeProject.rubric.map(item => (
            <div key={item.name}>
              <dt className="font-semibold">{item.name} ({item.weight})</dt>
              <dd>{item.exemplary}</dd>
            </div>
          ))}
        </dl>
      </details>
    </div>
  )
}

/**
 * Show the formulas that students used in the class rehearsal.
 * @param props The calculation steps in entry order.
 * @returns A formula reference that wraps on narrow screens.
 */
export function FormulaGuide({ rows }: { rows: string[][] }) {
  return (
    <dl className="mt-3 divide-y rounded-md border bg-muted/30">
      {rows.map(([cell, label, formula]) => (
        <div key={cell} className="grid gap-1 p-3 sm:grid-cols-[10rem_1fr]">
          <dt className="font-semibold">{cell} · {label}</dt>
          <dd className="min-w-0"><code className="select-all text-sm [overflow-wrap:anywhere]">{formula}</code></dd>
        </div>
      ))}
    </dl>
  )
}
