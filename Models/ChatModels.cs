using System.ComponentModel.DataAnnotations;

namespace WebPortfolio.Models;

public class ChatRequest
{
    [Required]
    [StringLength(1000)]
    public string Message { get; set; } = string.Empty;
}

public class ChatResponse
{
    public string Reply { get; set; } = string.Empty;
}