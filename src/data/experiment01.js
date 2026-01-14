const experiment01 = {
  id: "EXPERIMENT_01",

  title: "Placement Readiness — Classification Learning Project",

  goal:
    "To understand how basic classification models work on real-world student data.",

  status: "Learning · Baseline Complete",

  tools: ["Python", "pandas", "scikit-learn (basic)", "Jupyter Notebook"],

  logs: [
    {
      step: "Dataset Exploration",
      description:
        "I explored the dataset to understand available features, data quality, and initial patterns.",
      bullets: [
        "Checked number of samples and features",
        "Looked for missing or inconsistent values",
        "Observed distributions of academic and skill-related features",
      ],
      observation:
        "Some features appeared influential even before applying any model.",
    },

    {
      step: "Baseline Attempt",
      description:
        "I built a simple baseline classification model to understand the complete ML pipeline.",
      bullets: [
        "Performed a train-test split",
        "Used a basic classification approach",
        "Avoided heavy tuning intentionally",
      ],
      observation:
        "The goal was learning the workflow, not maximizing accuracy.",
    },

    {
      step: "Evaluation",
      description:
        "I evaluated the model using basic metrics to understand how it behaves.",
      bullets: [
        "Checked overall accuracy",
        "Compared predicted vs actual outputs",
      ],
      observation:
        "Accuracy alone does not explain why the model makes certain mistakes.",
    },

    {
      step: "Reflections",
      description:
        "This experiment helped me reflect on what I understand and what I need to improve.",
      bullets: [
        "Feature quality matters more than model choice at beginner level",
        "Models can be confidently wrong",
        "I need deeper understanding of scikit-learn internals",
      ],
      observation:
        "Error analysis is more important than chasing higher accuracy.",
    },
  ],

  notes: [
    "I should understand feature scaling and encoding better",
    "scikit-learn pipelines are something I want to learn next",
    "I want to practice proper error analysis",
  ],

  metrics: {
    problemType: "Classification",
    modelType: "Baseline classifier",
    evaluation: "Accuracy (basic)",
    stage: "Learning phase",
  },

  otherExperiments: [
    {
      name: "Netflix Dataset",
      description:
        "Exploratory data analysis project to practice extracting insights from data.",
    },
    {
      name: "Zomato Dataset",
      description:
        "Regression learning project to understand numeric prediction.",
    },
  ],
};

export default experiment01;
