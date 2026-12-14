/** @vitest-environment jsdom */
import { render } from "@testing-library/react"
import { expect, it } from "vitest"
import Kickoff from "@/app/student/unit04/lesson08/page"
import Panel from "@/app/student/unit04/lesson09/page"
import Showcase from "@/app/student/unit04/lesson10/page"
import { unit04ProjectFramework } from "@/data/unit-project-frameworks"

it("assigns six starters and teaches the seven-column classroom method", () => {
  const { container } = render(<Kickoff />)
  const downloads = Array.from(container.querySelectorAll("a[download]"))
  expect(downloads.map(link => link.getAttribute("download"))).toEqual(
    Array.from({ length: 6 }, (_, i) => `Unit04_Group${i + 1}_Cafe_Start.xlsx`),
  )
  for (const link of downloads) expect(link.getAttribute("href")).toContain("/resources/" + link.getAttribute("download"))
  for (const step of ["A6:G13", "INDEX(RawPOS[Orders]", "Weekly Waste Rate", "SDOrders", "SUMPRODUCT", "RawPOS", "B21"]) {
    expect(container.textContent).toContain(step)
  }
})

it("keeps the group file and the assessment consistent through the panel and showcase", () => {
  const { container, rerender } = render(<Panel />)
  for (const step of ["A5:B13", "D5:E8", "ROUNDUP", "Low", "Base", "High", "B13", "revision"]) {
    expect(container.textContent).toContain(step)
  }
  expect(container.querySelector("a[download]")).toBeNull()
  rerender(<Showcase />)
  expect(container.querySelector("a[download]")).toBeNull()
  for (const step of ["4–5 minutes", "two other teams", "3%", "trade-off", "SUMPRODUCT"]) {
    expect(container.textContent).toContain(step)
  }
  expect(unit04ProjectFramework.rubric.map(item => item.weight)).toEqual(["50%", "20%", "15%", "10%", "5%"])
})
