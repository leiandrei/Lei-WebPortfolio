namespace WebPortfolio.Models;

public class PortfolioSettings
{
    public string CvGoogleDriveUrl { get; set; } = string.Empty;
}

public class GmailSettings
{
    public string SmtpHost { get; set; } = "smtp.gmail.com";
    public int SmtpPort { get; set; } = 587;
    public string SenderEmail { get; set; } = string.Empty;
    public string AppPassword { get; set; } = string.Empty;
    public string RecipientEmail { get; set; } = string.Empty;
}

public class GroqSettings
{
    public string ApiKey { get; set; } = string.Empty;
    public string Model { get; set; } = "openai/gpt-oss-20b";
}

public record LinkItem(string Label, string Url);

public record SkillCategory(string DirectoryPath, List<string> Items);

public record ProjectItem(string Slug, List<string> Tags, string Description, string Url);

public class PortfolioViewModel
{
    public string TerminalHandle { get; set; } = "portfolio/lei_";
    public string UserPrompt { get; set; } = "~/leiai";
    public string ProfileImagePath { get; set; } = "/images/profile.jpg";
    public string HeroIntro { get; set; } = string.Empty;
    public string AboutBio { get; set; } = string.Empty;
    public string University { get; set; } = string.Empty;
    public string Degree { get; set; } = string.Empty;
    public List<LinkItem> Certifications { get; set; } = [];
    public string ExperienceRole { get; set; } = string.Empty;
    public List<string> ExperienceHighlights { get; set; } = [];
    public string InternshipProjectUrl { get; set; } = string.Empty;
    public List<SkillCategory> SkillCategories { get; set; } = [];
    public List<ProjectItem> Projects { get; set; } = [];
    public List<LinkItem> SocialLinks { get; set; } = [];
    public ContactFormModel ContactForm { get; set; } = new();
}