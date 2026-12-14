import { cafeProject, cafeQuestion } from "./unit04-project"
import { UnitData } from "@/types/unit"

export const unit04Data: UnitData = {
  id: "Unit 4",
  title: "Data-Driven Café",
  duration: "2 weeks",
  difficulty: "Intermediate",
  description: cafeQuestion,
  drivingQuestion: {
    question: cafeQuestion,
    context: cafeProject.performanceTask.context,
    scenario: "Use your assigned group workbook to recommend a preparation plan for the café manager.",
  },
  objectives: {
    content: ["Explain center and spread", "Interpret order z-scores", "Compare a forecast with available units"],
    skills: ["Use INDEX, TRIM and PROPER", "Calculate weighted waste with SUMPRODUCT", "Test three plans and create two charts"],
    deliverables: cafeProject.performanceTask.deliverables,
  },
  assessment: {
    performanceTask: { ...cafeProject.performanceTask, description: cafeQuestion },
    milestones: cafeProject.milestones,
    rubric: cafeProject.rubric,
  },

  learningSequence: {
    weeks: [
      {
        weekNumber: 1,
        title: "Data Cleaning & Exploration",
        description: "Master data cleaning techniques and exploratory statistical analysis",
        days: [
          {
            day: 1,
            focus: "Launch & Explore: Campus Café Challenge",
            activities: [
              "Entry event video: Data as a competitive advantage",
              "Virtual field trip context and challenge framing",
              "Comprehension checks on scenario and goals"
            ],
            resources: [
              "Raw POS CSV",
              "Café case brief"
            ]
          },
          {
            day: 2,
            focus: "Skill Introduction: Data Cleaning Fundamentals",
            activities: [
              "Demonstration: Text-to-Columns, TRIM, Remove Duplicates",
              "Guided cleaning using café POS sample",
              "Independent practice with complex messy data"
            ],
            resources: [
              "Cleaning cheat sheet"
            ]
          },
          {
            day: 3,
            focus: "Application Practice: Outliers & Descriptive Statistics",
            activities: [
              "Identify outliers using z-scores",
              "Compute mean, median, σ with Analysis ToolPak"
            ],
            resources: [
              "Analysis ToolPak quick guide"
            ],
            milestone: "Clean data & flag outliers"
          },
          {
            day: 4,
            focus: "Excel Charts & Data Visualization: Transforming Data into Business Insights",
            activities: [
              "Select appropriate chart types (column, line, pie, scatter)",
              "Build and format charts to reveal patterns",
              "Interpret visual insights for staffing and inventory"
            ],
            resources: [
              "Chart creation quick guides"
            ]
          },
          {
            day: 5,
            focus: "Advanced Forecast Automation (Regression)",
            activities: [
              "Set up Table-based forecast with FORECAST.LINEAR",
              "Add scenario toggle (Baseline vs PromoAdjusted)",
              "Implement audit checks and error handling"
            ],
            resources: [
              "/resources/unit04-forecasting-advanced-practice.csv",
              "Forecast template"
            ]
          }
        ]
      },
      {
        weekNumber: 2,
        title: "Forecasting & Recommendations",
        description: "Build predictive models and develop business recommendations",
        days: [
          {
            day: 6,
            focus: "New Skill Focus",
            activities: [
              "Teach regression forecasting (FORECAST.LINEAR / Analysis ToolPak)",
              "Modeling demo with sample data"
            ],
            resources: [
              "Regression guide"
            ]
          },
          {
            day: 7,
            focus: "Model Completion",
            activities: [
              "Build demand forecast model",
              "Simulate cost savings across scenarios"
            ],
            resources: [
              "Forecast template"
            ],
            milestone: "Complete forecast model & visuals"
          },
          ...cafeProject.milestones.map(step => ({
            day: step.day,
            focus: step.title,
            activities: step.criteria,
            resources: ["Assigned group workbook", "Project rubric"],
            milestone: step.title,
          })),
        ]
      }
    ]
  },

  studentChoices: {
    ventures: ["Café preparation for Weekend 9"],
    roles: cafeProject.studentChoices.roles,
    presentationFormats: cafeProject.studentChoices.presentationFormats,
  },
  prerequisites: {
    knowledge: ["Mean, median and sample standard deviation", "Waste and demand checks"],
    technology: ["Excel for the web", "Assigned group workbook"],
    resources: [{ title: "Group workbooks and instructions", url: "/student/unit04/lesson08/", type: "link" }]
  },

  differentiation: {
    struggling: [
      "Step-by-step screencasts for data cleaning procedures",
      "Structured checklist for data preparation workflow",
      "Peer tutoring pairs for Excel skill development",
      "Template worksheets with guided formulas"
    ],
    advanced: [
      "Introduce seasonal trendline analysis for advanced modeling",
      "Explore multivariable regression techniques",
      "Challenge students to create interactive dashboards",
      "Mentor struggling teammates in statistical concepts"
    ],
    ell: [
      "Statistical terms glossary with visual definitions",
      "Key Excel functions available in multiple languages",
      "Partner with fluent English speakers for peer support",
      "Visual step-by-step guides for technical procedures"
    ]
  }
}
