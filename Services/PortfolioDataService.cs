using WebPortfolio.Models;

namespace WebPortfolio.Services;

public interface IPortfolioDataService
{
    PortfolioViewModel GetPortfolioData();
}

public class PortfolioDataService : IPortfolioDataService
{
    public PortfolioViewModel GetPortfolioData()
    {
        return new PortfolioViewModel
        {
            HeroIntro = "I am Lei Andrei Domaoal, and I showcase my interests and skills on Data Science and Machine Learning by building smart and deployable ML models with real-world applications and integrations.",
            AboutBio = "I am an enthusiastic Computer Science student whose expertise mostly focuses on Data Science and Engineering, with a keen interest in building Machine Learning and Deep Learning models.",
            University = "polytechnic university of the philippines",
            Degree = "bachelor of science in computer science (2024-2026)",
            Certifications =
            [
                new LinkItem("ibm machine learning professional certificate", "https://coursera.org/share/386a7f68b99f048c9383e564aab7f8c9"),
                new LinkItem("datacamp associate data scientist certificate", "https://www.datacamp.com/certificate/DSA0010268921115"),
                new LinkItem("datacamp associate data engineer certificate", "https://www.datacamp.com/certificate/DEA0015602813715"),
                new LinkItem("datacamp sql associate certificate", "https://www.datacamp.com/certificate/SQA0019395961214")
            ],
            ExperienceRole = "./machine learning engineer intern",
            ExperienceHighlights =
            [
                "A remote ML Engineering internship from Flyrank AI lasting 3 months of work. Provided content strategists with data-driven SEO triage decision-support for optimizing website content publication.",
                "Engineered XGBoost and Random Forest regressors in Python on 340k+ search records to model CTR from intent and ranking signals, improving prediction accuracy over baseline (0.496 vs. 0.543 MAE)."
            ],
            InternshipProjectUrl = "https://github.com/leiandrei/flyrank-ml-internship-starter",
            SkillCategories =
            [
                new SkillCategory("./skills/programming-languages", ["python", "c/c++", "c#", "java", "r programming", "javascript"]),
                new SkillCategory("./skills/dev-tools", ["git", "jupyter", "bash", "docker"]),
                new SkillCategory("./skills/frameworks-and-dbs", ["fastapi", "asp.net core", "airflow", "mysql", "postgresql", "mariadb", "sqlite", "duckdb"]),
                new SkillCategory("./skills/data-science", ["numpy", "pandas", "sklearn", "tensorflow", "pytorch", "matplotlib", "seaborn", "plotly", "streamlit"])
            ],
            Projects =
            [
                new ProjectItem(
                    "projects/text-or-trap",
                    ["python", "sklearn"],
                    "Served and deployed an ML classifier model in detecting SMS Phishing using NTC dataset. Deployed in ASP.NET Web App and FastAPI.",
                    "https://github.com/leiandrei/sms-smishing-classification"
                ),
                new ProjectItem(
                    "projects/fraudulens",
                    ["python", "sklearn"],
                    "Modeled and benchmarked ML classifier models to predict fraudulent bank transactions within an imbalanced dataset.",
                    "https://github.com/leiandrei/FrauduLens-Credit-Card-Fraud-Detection-utilizing-Classifier-Models-and-Anomaly-Detection"
                ),
                new ProjectItem(
                    "projects/weather-batch-pipeline",
                    ["python", "airflow", "pandas", "docker", "postgresql"],
                    "Implemented a Batch ETL Data Pipeline architecture by pulling OpenWeatherMap API PH-based weather data. Orchestrated ETL tasks using DAGs in Apache Airflow.",
                    "https://github.com/leiandrei/Weather-API-ETL"
                ),
                new ProjectItem(
                    "projects/flexify",
                    ["c#", "aspnet core", "mssql", "docker"],
                    "Deployed a MVC Web Application using ASP.NET Core Web Framework running a MS SQL Server database deployed in Azure SQL and Render.",
                    "https://github.com/leiandrei/Flexify"
                )
            ],
            SocialLinks =
            [
                new LinkItem("./facebook", "https://facebook.com/domaoall.lei/"),
                new LinkItem("./linkedin", "https://linkedin.com/in/leiandrei"),
                new LinkItem("./instagram", "https://instagram.com/definitelynot.leii/"),
                new LinkItem("./github", "https://github.com/leiandrei")
            ]
        };
    }
}