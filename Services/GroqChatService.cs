using System.Net.Http.Headers;
using System.Text;
using System.Text.Json;
using Microsoft.Extensions.Options;
using WebPortfolio.Models;

namespace WebPortfolio.Services;

public interface IChatService
{
    Task<string> AskAsync(string userMessage);
}

public class GroqChatService : IChatService
{
    private readonly HttpClient _httpClient;
    private readonly GroqSettings _settings;

    private const string Endpoint = "https://api.groq.com/openai/v1/chat/completions";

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

    public GroqChatService(HttpClient httpClient, IOptions<GroqSettings> settings)
    {
        _httpClient = httpClient;
        _settings = settings.Value;
    }

    public async Task<string> AskAsync(string userMessage)
    {
        if (string.IsNullOrWhiteSpace(_settings.ApiKey))
        {
            return "[system]: Groq API key is not configured yet.";
        }

        var payload = new
        {
            model = _settings.Model,
            messages = new[]
            {
                new { role = "system", content = SystemPrompt },
                new { role = "user", content = userMessage }
            },
            temperature = 0.6,
            max_completion_tokens = 512
        };

        var json = JsonSerializer.Serialize(payload);
        using var request = new HttpRequestMessage(HttpMethod.Post, Endpoint);
        request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", _settings.ApiKey);
        request.Content = new StringContent(json, Encoding.UTF8, "application/json");

        using var response = await _httpClient.SendAsync(request);

        if (!response.IsSuccessStatusCode)
        {
            return $"[error {(int)response.StatusCode}]: Unable to reach Groq AI service right now.";
        }

        using var stream = await response.Content.ReadAsStreamAsync();
        using var doc = await JsonDocument.ParseAsync(stream);

        var reply = doc.RootElement
            .GetProperty("choices")[0]
            .GetProperty("message")
            .GetProperty("content")
            .GetString();

        return reply?.Trim() ?? "[empty response]";
    }
}