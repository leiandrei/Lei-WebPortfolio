using System.Net;
using System.Net.Mail;
using Microsoft.Extensions.Options;
using WebPortfolio.Models;

namespace WebPortfolio.Services;

public interface IEmailService
{
    Task SendContactEmailAsync(ContactFormModel form);
}

public class GmailEmailService : IEmailService
{
    private readonly GmailSettings _settings;

    public GmailEmailService(IOptions<GmailSettings> settings)
    {
        _settings = settings.Value;
    }

    public async Task SendContactEmailAsync(ContactFormModel form)
    {
        if (string.IsNullOrWhiteSpace(_settings.SenderEmail) ||
            string.IsNullOrWhiteSpace(_settings.AppPassword) ||
            _settings.AppPassword == "your-16-char-gmail-app-password")
        {
            throw new InvalidOperationException("Gmail SMTP credentials are not configured in appsettings.json.");
        }

        using var client = new SmtpClient(_settings.SmtpHost, _settings.SmtpPort)
        {
            EnableSsl = true,
            UseDefaultCredentials = false,
            Credentials = new NetworkCredential(_settings.SenderEmail, _settings.AppPassword)
        };

        using var message = new MailMessage
        {
            From = new MailAddress(_settings.SenderEmail, "Web Portfolio Terminal"),
            Subject = $"[Portfolio Contact] {form.FullName}",
            Body = $"From: {form.FullName} <{form.Email}>\n\nMessage:\n{form.Message}",
            IsBodyHtml = false
        };

        message.ReplyToList.Add(new MailAddress(form.Email, form.FullName));
        message.To.Add(_settings.RecipientEmail);

        await client.SendMailAsync(message);
    }
}