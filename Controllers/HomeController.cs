using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;
using WebPortfolio.Models;
using WebPortfolio.Services;

namespace WebPortfolio.Controllers;

public class HomeController : Controller
{
    private readonly IPortfolioDataService _portfolioService;
    private readonly PortfolioSettings _settings;

    public HomeController(IPortfolioDataService portfolioService, IOptions<PortfolioSettings> settings)
    {
        _portfolioService = portfolioService;
        _settings = settings.Value;
    }

    [HttpGet]
    public IActionResult Index()
    {
        var model = _portfolioService.GetPortfolioData();
        return View(model);
    }

    [HttpGet]
    public IActionResult DownloadCv()
    {
        if (string.IsNullOrWhiteSpace(_settings.CvGoogleDriveUrl))
        {
            return NotFound("CV link is not configured.");
        }

        return Redirect(_settings.CvGoogleDriveUrl);
    }
}