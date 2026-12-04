export const PROJECTS = [
  {
    "name": "text-or-trap",
    "category": "machine learning / web",
    "title": "SMS phishing detection",
    "description": "Detect phishing in SMS messages using the NTC dataset. Built and served an ML classifier, then integrated it into an ASP.NET web application through FastAPI.",
    "tags": [
      "python",
      "sklearn",
      "c#"
    ],
    "flow": [
      "NTC dataset",
      "ML classifier",
      "FastAPI",
      "ASP.NET app"
    ]
  },
  {
    "name": "weather-batch-pipeline",
    "category": "data engineering",
    "title": "Philippine weather ETL",
    "description": "Pull Philippine weather data from OpenWeatherMap into a batch ETL pipeline. Implemented the pipeline architecture and orchestrated ETL tasks using Apache Airflow DAGs.",
    "tags": [
      "python",
      "airflow",
      "pandas",
      "docker",
      "postgresql"
    ],
    "flow": [
      "OpenWeatherMap",
      "Airflow DAGs",
      "Batch ETL"
    ]
  },
  {
    "name": "fraudulens",
    "category": "machine learning",
    "title": "Bank transaction classification",
    "description": "Predict fraudulent bank transactions within an imbalanced dataset. Modeled and benchmarked ML classifiers for transaction fraud prediction.",
    "tags": [
      "python",
      "sklearn"
    ],
    "flow": [
      "Transactions",
      "ML classifiers",
      "Benchmarking"
    ]
  },
  {
    "name": "flexify",
    "category": "web development",
    "title": "ASP.NET Core MVC application",
    "description": "Build and deploy a database-backed MVC web application. Deployed an ASP.NET Core application with a Microsoft SQL Server database using Azure SQL and Render.",
    "tags": [
      "c#",
      "asp.net core",
      "ms sql",
      "docker"
    ],
    "flow": [
      "ASP.NET Core",
      "SQL Server",
      "Azure SQL / Render"
    ]
  }
];
export const REPLIES = {
  "help": "commands:\n  about           bio & education\n  experience      internship & ML work\n  skills          languages, ML & data stack\n  projects        featured repositories\n  certifications  IBM & DataCamp badges\n  contact         ways to reach Lei\n  clear           clear terminal buffer\n  exit            close this window",
  "about": "name    Lei Andrei Domaoal\nschool  Polytechnic University of the Philippines (2024 - 2026)\ndegree  B.S. in Computer Science\nfocus   Data Science, Data Engineering, ML & Deep Learning",
  "skills": "languages  python \u00b7 c# \u00b7 javascript \u00b7 c/c++ \u00b7 c \u00b7 java \u00b7 r\nml / dl    sklearn \u00b7 xgboost \u00b7 pytorch \u00b7 tensorflow \u00b7 keras\ndata       pandas \u00b7 numpy \u00b7 matplotlib \u00b7 seaborn \u00b7 plotly \u00b7 pyspark\nweb / db   fastapi \u00b7 asp.net core \u00b7 airflow \u00b7 postgresql \u00b7 duckdb \u00b7 docker",
  "projects": "./text-or-trap\n  SMS phishing ML classifier (FastAPI + ASP.NET)\n./weather-batch-pipeline\n  PH weather batch ETL with Apache Airflow DAGs\n./fraudulens\n  Imbalanced bank transaction fraud classification\n./flexify\n  ASP.NET Core MVC with Azure SQL & Render",
  "experience": "role    ML Engineer Intern @ Flyrank AI (3 months, remote)\nimpact  0.543 -> 0.496 MAE on 340k+ search records\nwork    XGBoost & Random Forest CTR models for SEO triage",
  "certifications": "IBM       Machine Learning Professional Certificate\nDataCamp  Associate Data Scientist \u00b7 Associate Data Analyst\n          Associate Data Engineer \u00b7 SQL Associate",
  "contact": "form    ./contacts section below\nlinks   ./github \u00b7 ./linkedin \u00b7 ./facebook \u00b7 ./instagram"
};
export const ICON_FILES = {
  "python": "python.svg",
  "javascript": "javascript.svg",
  "c": "c.svg",
  "c/c++": "c-c.svg",
  "html": "html.svg",
  "css": "css.svg",
  "r programming": "r-programming.svg",
  "pyspark": "pyspark.svg",
  "sklearn": "sklearn.svg",
  "pytorch": "pytorch.svg",
  "tensorflow": "tensorflow.svg",
  "pandas": "pandas.svg",
  "numpy": "numpy.svg",
  "streamlit": "streamlit.svg",
  "fastapi": "fastapi.svg",
  "postgresql": "postgresql.svg",
  "asp.net core": "asp-net-core.svg",
  "mysql": "mysql.svg",
  "mariadb": "mariadb.svg",
  "sqlite": "sqlite.svg",
  "duckdb": "duckdb.svg",
  "git": "git.svg",
  "bash": "bash.svg",
  "jupyter": "jupyter.svg",
  "airflow": "apacheairflow.svg",
  "c#": "csharp.svg",
  "java": "java.svg",
  "seaborn": "seaborn.svg",
  "matplotlib": "matplotlib.svg",
  "plotly": "plotly.svg",
  "keras": "keras.svg",
  "docker": "docker.svg",
  "xgboost": "xgboost.svg"
};
export function resolveLocalReply(raw) {
  const cmd = raw.trim().toLowerCase();
  if (REPLIES[cmd]) return REPLIES[cmd];
  if (cmd === "certs" || cmd.includes("cert")) return REPLIES.certifications;
  if (/skill|stack|tech/.test(cmd)) return REPLIES.skills;
  if (/project|repo/.test(cmd)) return REPLIES.projects;
  if (/exp|intern|flyrank/.test(cmd)) return REPLIES.experience;
  if (/about|who|educ/.test(cmd)) return REPLIES.about;
  if (/contact|email|reach/.test(cmd)) return REPLIES.contact;
  return null;
}
export function nextTypedLength(shown, length, step = 2) { return Math.min(shown + step, length); }
export function nextScrollTop(top, maximum) {
  const remaining = maximum - top;
  if (remaining <= 0) return top;
  return Math.min(maximum, top + (remaining <= 12 ? remaining : Math.max(4, Math.ceil(remaining * .35))));
}
