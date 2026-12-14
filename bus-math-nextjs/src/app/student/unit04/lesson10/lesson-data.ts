// Data-Driven Café, Lesson 10 data - extracted from MCP curriculum database
import type { LessonPhaseName } from "@/types/lesson"

import { UNIT_REF_MAP } from "@/data/unit-registry"
export const unit04Data = UNIT_REF_MAP[4]
export const lesson10Data = {
  id: "mds5vu0m46dubjfe22",
  title: "Public Presentation: Café Management Showcase",
  sequence: 10,
  unitId: "mdrhlhv2yok8auw4s3s",
  learningObjectives: [
    "Present the Weekend 9 decision in 4–5 minutes",
    "Trace a chart value and answer a question about a risk",
    "Review two other teams and submit the final workbook"
  ],
  keyConcepts: [
    "Evidence trace",
    "Demand uncertainty",
    "Peer review"
  ],
  durationEstimateMinutes: 50,
  pedagogicalApproach: ["Group project with a workbook checkpoint"],
  rationale: "Use the revised workbook to explain the decision to café management.",
  status: "Revised"
}


export const lesson10Phases: { id: string; phaseName: LessonPhaseName; sequence: number; description: string }[] = [
  {
    id: "phase_project_presentation",
    phaseName: "Project Presentation",
    sequence: 1,
    description: "Final presentations and peer review"
  }
]
