// Data-Driven Café, Lesson 9 data - extracted from MCP curriculum database
import type { LessonPhaseName } from "@/types/lesson"

import { UNIT_REF_MAP } from "@/data/unit-registry"
export const unit04Data = UNIT_REF_MAP[4]
export const lesson09Data = {
  id: "mds5vu0j0lk9gw4jkfkj",
  title: "Mock Panel & Revision: Presentation Rehearsal",
  sequence: 9,
  unitId: "mdrhlhv2yok8auw4s3s",
  learningObjectives: [
    "Forecast Weekend 9 and build two charts",
    "Test Low, Base and High for waste and service",
    "Rehearse for 4–5 minutes and record one revision"
  ],
  keyConcepts: [
    "FORECAST.LINEAR and SUMIF",
    "Waste and service checks",
    "Peer feedback"
  ],
  durationEstimateMinutes: 50,
  pedagogicalApproach: ["Group project with a workbook checkpoint"],
  rationale: "Use the Lesson 8 workbook to test the decision and revise the presentation.",
  status: "Revised"
}


export const lesson09Phases: { id: string; phaseName: LessonPhaseName; sequence: number; description: string }[] = [
  {
    id: "phase_project_milestone",
    phaseName: "Project Milestone",
    sequence: 1,
    description: "Prototype completion and presentation rehearsal"
  }
]
