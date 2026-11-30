using System.Text;
using System.Text.Json;
using Microsoft.Extensions.Options;
using WebPortfolio.Models;

namespace WebPortfolio.Services;

public interface IChatService
{
    Task<string> AskAsync(string userMessage);
}

public class GeminiChatService : IChatService
{
    private readonly HttpClient _httpClient;
    private readonly GeminiSettings _settings;

    private const string SystemPrompt = """
        You are the terminal AI assistant embedded in Lei Andrei Domaoal's Web Portfolio.
        Keep answers concise, helpful, and aligned with a developer terminal tone.
        Facts about Lei Andrei Domaoal:
        - BS Computer Science student at Polytechnic University of the Philippines (2024-2026).
        - Focus: Data Science, Data Engineering, Machine Learning, Deep Learning, and ASP.NET Core MVC web applications.
        - Experience: Remote Machine Learning Engineer Intern at Flyrank AI (3 months). Built XGBoost and Random Forest regressors in Python on 340k+ search records to predict CTR (improving MAE from 0.543 baseline to 0.496) for SEO content triage.
        - Certifications: IBM Machine Learning Professional Certificate, DataCamp Associate Data Scientist, DataCamp Associate Data Engineer, DataCamp SQL Associate.
        - Skills: Python, C/C++, C#, Java, R, JavaScript, FastAPI, ASP.NET Core, Apache Airflow, MySQL, PostgreSQL, MariaDB, SQLite, DuckDB, Git, Jupyter, Bash, Docker, NumPy, Pandas, Scikit-Learn, TensorFlow, PyTorch, Matplotlib, Seaborn, Plotly, Streamlit.
        - Key Projects:
          1. Text or Trap: SMS Phishing ML classifier trained on NTC data, deployed via FastAPI and ASP.NET Core.
          2. FrauduLens: Imbalanced credit card/bank fraud classification benchmark using Python and Scikit-Learn.
          3. Weather Batch Pipeline: Batch ETL pipeline pulling OpenWeatherMap Philippine weather data orchestrated via Apache Airflow DAGs, Docker, and PostgreSQL.
          4. Flexify: Full-stack ASP.NET Core MVC web app backed by MS SQL Server deployed on Azure SQL and Render.
        """;

    public GeminiChatService(HttpClient httpClient, IOptions<GeminiSettings> settings)
    {
        _httpClient = httpClient;
        _settings = settings.Value;
    }

    public async Task<string> AskAsync(string userMessage)
    {
        if (string.IsNullOrWhiteSpace(_settings.ApiKey) || _settings.ApiKey == "YOUR_GEMINI_API_KEY")
        {
            return "[system]: Gemini API key is not configured yet. Add your key under GeminiSettings:ApiKey in appsettings.json to enable live responses.";
        }

        var endpoint = $"https://generativelanguage.googleapis.com/v1beta/models/{_settings.Model}:generateContent?key={_settings.ApiKey}";

        var payload = new
        {
            systemInstruction = new
            {
                parts = new[] { new { text = SystemPrompt } }
            },
            contents = new[]
            {
                new
                {
                    role = "user",
                    parts = new[] { new { text = userMessage } }
                }
            }
        };

        var json = JsonSerializer.Serialize(payload);
        using var content = new StringContent(json, Encoding.UTF8, "application/json");
        using var response = await _httpClient.PostAsync(endpoint, content);

        if (!response.IsSuccessStatusCode)
        {
            return $"[error {(int)response.StatusCode}]: Unable to reach AI service right now.";
        }

        using var stream = await response.Content.ReadAsStreamAsync();
        using var doc = await JsonDocument.ParseAsync(stream);

        var reply = doc.RootElement
            .GetProperty("candidates")[0]
            .GetProperty("content")
            .GetProperty("parts")[0]
            .GetProperty("text")
            .GetString();

        return reply ?? "[empty response]";
    }
}