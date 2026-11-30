using Microsoft.AspNetCore.Mvc;
using WebPortfolio.Models;
using WebPortfolio.Services;

namespace WebPortfolio.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ChatController : ControllerBase
{
    private readonly IChatService _chatService;

    public ChatController(IChatService chatService)
    {
        _chatService = chatService;
    }

    [HttpPost]
    public async Task<IActionResult> Post([FromBody] ChatRequest request)
    {
        if (!ModelState.IsValid || string.IsNullOrWhiteSpace(request.Message))
        {
            return BadRequest(new ChatResponse { Reply = "[400]: Prompt cannot be empty." });
        }

        var reply = await _chatService.AskAsync(request.Message);
        return Ok(new ChatResponse { Reply = reply });
    }
}