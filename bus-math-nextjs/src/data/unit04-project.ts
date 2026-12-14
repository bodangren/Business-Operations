import type { UnitProjectFramework } from "@/types/unit-project-framework"

export const cafeQuestion = "Which Weekend 9 plan can cover forecast demand and keep expected food waste at or below 3%?"

export const cafeFiles = Array.from({ length: 6 }, (_, i) => `Unit04_Group${i + 1}_Cafe_Start.xlsx`)

export const cafeProject: UnitProjectFramework = {
  unitId: "unit04",
  unitTitle: "Data-Driven Café",
  performanceTask: {
    title: "Weekend 9 preparation plan",
    scenario: cafeQuestion,
    audience: "Café management",
    context: "Use eight weekends of synthetic café records. One prepared unit serves one order.",
    duration: "4–5 minutes",
    deliverables: ["One group workbook for Lessons 8–10", "Presentation notes or slides", "Two peer reviews"],
    requirements: [
      "Keep nine source records. Explain the duplicate and build eight unique rows in CleanPOS.",
      "Use INDEX, weekly waste rates, order z-scores and weighted historical waste.",
      "Forecast Weekend 9. Test Low, Base and High against both limits. Show two charts.",
      "Explain the choice, one risk and one revision. Trace a chart value to its inputs.",
    ],
  },
  milestones: [
    {
      id: "foundation", day: 8, title: "Check the source and build Analysis",
      description: "Open the assigned group file and keep it through Lesson 10.",
      focus: "Verify the records and explain the demand pattern.",
      criteria: [
        "Record the question, risk and duplicate. Keep RawPOS in its original order.",
        "Complete all seven CleanPOS columns and B16:B21. Check weighted waste against total waste divided by total prepared.",
      ],
      deliverables: ["Assigned workbook with Analysis and the initial Recommendation entries"],
    },
    {
      id: "integration", day: 9, title: "Test the plans and revise",
      description: "Continue the Lesson 8 workbook. Rehearse with another team.",
      focus: "Compare the waste and service checks for each plan.",
      criteria: [
        "Complete Forecasting and Dashboard. Check both charts and record all three results.",
        "Cite demand, available units and planned waste. Explain a limit and record one revision from peer feedback.",
      ],
      deliverables: ["Completed workbook with Recommendation", "Rehearsal notes with one revision"],
    },
    {
      id: "professional", day: 10, title: "Present to café management",
      description: "Use the same workbook to defend the Weekend 9 decision.",
      focus: "Trace one chart value and explain one uncertainty.",
      criteria: [
        "Present for 4–5 minutes. Support the choice or a proposed revision with the three plan checks.",
        "Answer questions with workbook evidence. Review two other teams.",
      ],
      deliverables: ["Final workbook", "Notes or slides", "Two peer reviews"],
    },
  ],
  rubric: [
    {
      name: "Technical accuracy", weight: "50%", focus: "Source, statistics and model",
      exemplary: "Verify the duplicate, eight rows, weekly rates, order z-scores, weighted waste, forecast and all six checks.",
      proficient: "The model works with a minor error that leaves the decision intact.",
      developing: "Missing records or formula errors change the forecast or checks.",
    },
    {
      name: "Strategic rationale", weight: "20%", focus: "Decision and risk",
      exemplary: "Support the choice with three figures and a limit. A justified change earns full credit when no plan passes both checks.",
      proficient: "The figures support the choice but the risk needs detail.",
      developing: "The decision ignores a shortage or excess waste.",
    },
    {
      name: "Communication and clarity", weight: "15%", focus: "Charts and evidence",
      exemplary: "Label both charts, trace a value and show one revision from peer feedback.",
      proficient: "Both charts support the claim but one label or link is unclear.",
      developing: "A missing chart or trace makes the claim hard to verify.",
    },
    {
      name: "Time management", weight: "10%", focus: "Delivery",
      exemplary: "Finish in 4–5 minutes with clear transitions.",
      proficient: "A small timing error leaves the main evidence clear.",
      developing: "Poor timing prevents the team from showing its evidence.",
    },
    {
      name: "Questions and answers", weight: "5%", focus: "Use of evidence",
      exemplary: "Answer a question directly with a cell value or assumption.",
      proficient: "The answer is accurate but lacks a clear source.",
      developing: "The answer conflicts with the workbook.",
    },
  ],
  studentChoices: {
    roles: ["Source checker", "Formula builder", "Chart reviewer", "Presenter"],
    presentationFormats: ["Dashboard with speaking notes", "Dashboard with slides"],
  },
  resources: {
    templates: [],
    datasets: cafeFiles.map((file, i) => ({
      title: file, type: "excel-template", description: `Group ${i + 1} only. Keep this file for Lessons 8–10.`,
      required: false, url: "/resources/" + file,
    })),
    guides: [{ title: "Group workbook instructions", type: "guide", description: "Use only your assigned workbook.", required: true, url: "/student/unit04/lesson08/" }],
  },
  validation: {
    peerReviewCriteria: ["Check one formula and one chart value.", "Give one strength and one specific change."],
    selfAssessmentQuestions: ["Do the figures support the decision?", "What could change demand?"],
    teacherCheckpoints: ["Check the eight unique weekends.", "Test the three plans.", "Check the evidence trace and peer reviews."],
  },
}
