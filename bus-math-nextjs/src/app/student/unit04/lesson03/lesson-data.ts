// Data-Driven Café, Lesson 3 data - extracted from MCP curriculum database
import { UNIT_REF_MAP } from "@/data/unit-registry"
export const unit04Data = UNIT_REF_MAP[4]
export const lesson03Data = {
  id: "mds5vtzvyf1dspv83qk",
  title: "Outliers and Data Quality",
  sequence: 3,
  unitId: "mdrhlhv2yok8auw4s3s",
  learningObjectives: [
    "Explain and calculate sample standard deviation",
    "Use z-scores and source evidence to review unusual values",
    "Evaluate data quality and defend cleaning decisions",
    "Explain why outliers matter to planning and forecasting"
  ],
  keyConcepts: [
    "Standard deviation measures spread around the mean",
    "Z-scores measure distance from the reference mean",
    "Outlier detection: a ±2 review cutoff",
    "Data quality decisions: keep, flag, or remove"
  ],
  durationEstimateMinutes: 45,
  pedagogicalApproach: [
    "Compare spread with a dot plot, then calculate a sample standard deviation and use it in a z-score"
  ],
  rationale: "Use the reference distribution to measure distance, then check source records before changing data.",
  status: "Draft"
}


// Lesson phases from MCP curriculum database
export const lesson03Phases = [
  {
    id: "phase_hook_3",
    phaseName: "Hook" as const,
    sequence: 1,
    description: "Review previous learning and connect to today's application activities",
    // No component needed for this phase.
  },
  {
    id: "phase_introduction_3",
    phaseName: "Introduction" as const,
    sequence: 2,
    description: "Introduce Descriptive statistics: mean, median, standard deviation, and z-scores and connect to business applications",
    // component: "ComprehensionCheck" (id: 1753927633396e4osrw16s) - To assess understanding of the concepts.
  },
  {
    id: "phase_guided_practice_3",
    phaseName: "Guided Practice" as const,
    sequence: 3,
    description: "Work through structured examples applying Descriptive statistics: mean, median, standard deviation, and z-scores with teacher support",
    // component: "SpreadsheetTemplates" (id: 17539277832972t3mivyfi) - To practice calculating descriptive statistics in a template.
  },
  {
    id: "phase_independent_practice_3",
    phaseName: "Independent Practice" as const,
    sequence: 4,
    description: "Apply Descriptive statistics: mean, median, standard deviation, and z-scores independently to solve authentic business problems",
    // component: "SpreadsheetTemplates" (id: 17539277832972t3mivyfi) - To practice calculating descriptive statistics in a template.
  },
  {
    id: "phase_assessment_3",
    phaseName: "Assessment" as const,
    sequence: 5,
    description: "Demonstrate understanding through formative assessment and peer evaluation",
    // component: "ComprehensionCheck" (id: 1753927633396e4osrw16s) - A quiz to assess learning objectives.
  },
  {
    id: "phase_closing_3",
    phaseName: "Closing" as const,
    sequence: 6,
    description: "Consolidate learning and connect to broader unit goals and real-world applications",
    // component: "ReflectionJournal" (id: 17539344847679d0wbeyuw) - To guide student reflection on the lesson.
  }
]
