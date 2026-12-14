// Data-Driven Café, Lesson 8 - Group Project Kickoff
import type { LessonPhaseName } from "@/types/lesson"

import { UNIT_REF_MAP } from "@/data/unit-registry"
export const unit04Data = UNIT_REF_MAP[4]
export const lesson08Data = {
  id: "mds5vu0feh581clfpa",
  title: "Project Kickoff: Team Setup",
  sequence: 8,
  unitId: "mdrhlhv2yok8auw4s3s",
  learningObjectives: [
    "Check the duplicate and use INDEX to build the seven-column CleanPOS table",
    "Calculate weekly waste, order z-scores and weighted historical waste",
    "Record a question, risk and source check in the assigned workbook"
  ],
  keyConcepts: [
    "Source order and duplicate records",
    "Sample standard deviation and order z-scores",
    "SUMPRODUCT and weighted waste"
  ],
  durationEstimateMinutes: 50,
  pedagogicalApproach: ["Group project with a workbook checkpoint"],
  rationale: "Keep the same five sheets for Lessons 8–10. Each group has different synthetic data.",
  status: "Revised"
}


export const lesson08Phases: { id: string; phaseName: LessonPhaseName; sequence: number; description: string }[] = [
  {
    id: "phase_project_kickoff",
    phaseName: "Project Launch",
    sequence: 1,
    description: "Kickoff the team project with business scenario and data assignment"
  }
]
