/**
 * @vitest-environment jsdom
 */
import React from "react"
import { describe, expect, it } from "vitest"
import { render, screen } from "@testing-library/react"
import "@testing-library/jest-dom"
import Unit01Lesson01Page from "@/app/student/unit01/lesson01/page"
import Unit01Lesson02Page from "@/app/student/unit01/lesson02/page"
import Unit01Lesson08Page from "@/app/student/unit01/lesson08/page"
import Unit01Lesson09Page from "@/app/student/unit01/lesson09/page"
import Unit04Lesson06Page from "@/app/student/unit04/lesson06/page"
import Unit04Lesson07Page from "@/app/student/unit04/lesson07/page"
import Unit05Lesson03Page from "@/app/student/unit05/lesson03/page"

describe("canonical lesson routes", () => {
  it("renders the standard lesson as one route with four sections", () => {
    render(<Unit01Lesson01Page />)

    const headings = screen.getAllByRole("heading", { level: 2 }).map((heading) => heading.textContent)
    expect(headings.slice(0, 4)).toEqual(["Start", "Learn", "Do", "Check"])
    for (const anchor of ["start", "learn", "do", "check"]) {
      expect(document.getElementById(anchor), anchor).not.toBeNull()
    }
  })

  it("renders a lesson whose source phases used conditional returns", () => {
    render(<Unit01Lesson02Page />)

    expect(document.getElementById("start")).not.toBeNull()
    expect(document.getElementById("check")).not.toBeNull()
  })

  it("renders project milestone lessons as one milestone section", () => {
    render(<Unit01Lesson08Page />)

    const headings = screen.getAllByRole("heading", { level: 2 }).map((heading) => heading.textContent)
    expect(headings).toContain("Start")
    expect(document.getElementById("start")).not.toBeNull()
  })

  it("renders a milestone lesson whose legacy phase page re-exported the lesson", () => {
    render(<Unit01Lesson09Page />)

    expect(document.getElementById("start")).not.toBeNull()
    expect(screen.getByText(/Milestone 2 Acceptance Criteria/)).toBeInTheDocument()
  })

  it("renders an Excel lesson with its interactive content", () => {
    render(<Unit05Lesson03Page />)

    expect(document.getElementById("do")).not.toBeNull()
    expect(document.getElementById("check")).not.toBeNull()
  })
})

describe("Unit 4 Lesson 6 dashboard", () => {
  it("teaches the plan lookup and tests the fixed chart sources", () => {
    render(<Unit04Lesson06Page />)

    expect(screen.getByRole("figure", { name: "How data moves to the dashboard" })).toBeInTheDocument()
    expect(screen.getByText("=COUNTIF(Plans[Scenario],ScenarioChoice)")).toBeInTheDocument()
    expect(screen.getByText("=SUMIF(Plans[Scenario],ScenarioChoice,Plans[Plan prepared])")).toBeInTheDocument()
    const rehearsal = screen.getByText("Show the High plan check")
    expect(rehearsal.closest("details")).not.toHaveAttribute("open")
    rehearsal.click()
    expect(rehearsal.closest("details")).toHaveAttribute("open")

    const build = document.getElementById("do")
    expect(build).toHaveTextContent("A5:B13")
    expect(build).toHaveTextContent("D5:E8")
    expect(build).toHaveTextContent("Keep the eight history rows for this exercise.")
    expect(build).toHaveTextContent("The order line and the Historical and Target bars stay the same.")
    expect(screen.getByRole("link", { name: "Unit04_L06_Start.xlsx" })).toHaveAttribute(
      "href", expect.stringMatching(/\/resources\/unit04-lesson06-student\.xlsx$/),
    )
  })
})

describe("Unit 4 Lesson 7 project rehearsal", () => {
  it("guides the five workbook steps and transfers them to the project", () => {
    render(<Unit04Lesson07Page />)

    expect(screen.getByRole("figure", { name: "Follow the work through the five sheets" })).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Unit04_L07_Start.xlsx" })).toHaveAttribute(
      "href", expect.stringMatching(/unit04-lesson07-student\.xlsx$/),
    )
    const build = document.getElementById("do")
    for (const checkpoint of ["A14:E14", "Data!A6:E13", "Analysis!A6", "Paste Values", "FORECAST.LINEAR", "A5:B13", "D5:E8", "B13"]) {
      expect(build).toHaveTextContent(checkpoint)
    }
    expect(document.getElementById("learn")).toHaveTextContent("Start with an empty CleanPOS table")
    const check = screen.getByText("Show the three plan results").closest("details")
    expect(check).not.toHaveAttribute("open")
    check?.querySelector("summary")?.click()
    expect(check).toHaveAttribute("open")
    expect(check).toHaveTextContent("3.79%")
    expect(document.getElementById("check")).toHaveTextContent("Use the same file in Lessons 9 and 10.")
    expect(document.getElementById("check")).toHaveTextContent("record one change from peer feedback")
  })
})
