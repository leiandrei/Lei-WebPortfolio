using Microsoft.AspNetCore.Mvc;
using WebPortfolio.Models;
using WebPortfolio.Services;

namespace WebPortfolio.Controllers;

public class ContactController : Controller
{
    private readonly IEmailService _emailService;

    public ContactController(IEmailService emailService)
    {
        _emailService = emailService;
    }

    [HttpPost]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Send([FromBody] ContactFormModel model)
    {
        if (!ModelState.IsValid)
        {
            var firstError = ModelState.Values
                .SelectMany(v => v.Errors)
                .Select(e => e.ErrorMessage)
                .FirstOrDefault() ?? "Invalid form input.";

            return BadRequest(new { success = false, message = firstError });
        }

        try
        {
            await _emailService.SendContactEmailAsync(model);
            return Ok(new { success = true, message = "[200 OK] Message transmitted to Lei's Gmail." });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { success = false, message = $"[500 ERR] {ex.Message}" });
        }
    }
}