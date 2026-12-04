# >~portfolio/lei_

A monochrome, bash terminal-inspired personal web portfolio built with **ASP.NET Core MVC (.NET 10.0)** and **Tailwind CSS v4**, featuring an embedded **Groq AI** terminal assistant, and **Gmail SMTP** contact delivery.

---
## Features

- **Bash Terminal UI/UX**: Directory-style navigation (`> ls`, `./about`, `./experience`, `./skills`, `./projects`, `./contacts`), `Jetbrains Mono` & `Architype Fodor` typography, IntersectionObserver typing animations on section headers, lazy-scroll reveal transitions, responsive mobile hamburger menu, and a quick scroll-to-top button.
- **Embedded AI Terminal Chatbot (`> ai_chat_`)**: Floating terminal assistant powered by the **Groq Chat Completions API** (`openai/gpt-oss-20b`), pre-configured with system context covering education, Flyrank AI internship experience, certifications, tech stack, and projects.
- **Gmail SMTP Contact Form (`$contacts_`)**: Asynchronous form submission protected with ASP.NET Core Anti-Forgery tokens, sending inquiries directly to Gmail via `smtp.gmail.com` (`STARTTLS`).
---

## Tech Stack

- **Backend**: C#, ASP.NET Core MVC (.NET 10.0)
- **Frontend**: Razor Views (`.cshtml`), Tailwind CSS v4 (`@tailwindcss/cli`), Vanilla JavaScript (ES6+)
- **Integrations**: Groq API (`openai/gpt-oss-20b`), Gmail SMTP (`System.Net.Mail`), Google Drive
- **DevOps**: Docker, Docker Compose, .NET User Secrets

---

## Project Structure

```text
WebPortfolio/
├── Controllers/
│   ├── ChatController.cs          # REST endpoint (/api/chat) for the AI terminal assistant
│   ├── ContactController.cs       # AJAX POST endpoint (/Contact/Send) for Gmail SMTP
│   └── HomeController.cs          # Main portfolio view and Google Drive CV redirect
├── Models/
│   ├── ChatModels.cs              # Request/response DTOs for chat completions
│   ├── ContactFormModel.cs        # Data-annotated contact form model
│   └── PortfolioViewModel.cs      # View models and strongly typed app settings
├── Services/
│   ├── GmailEmailService.cs       # SMTP client wrapper for Gmail delivery
│   ├── GroqChatService.cs         # HttpClient integration with Groq API
│   └── PortfolioDataService.cs    # Structured portfolio content (bio, skills, projects, links)
├── Styles/
│   └── app.css                    # Tailwind CSS v4 source stylesheet and custom animations
├── Views/
│   ├── Home/
│   │   └── Index.cshtml           # Single-page bash terminal portfolio view
│   └── Shared/
│       └── _Layout.cshtml         # Sticky terminal navbar and mobile menu drawer
├── wwwroot/
│   ├── css/app.css                # Compiled & minified Tailwind CSS output (gitignored)
│   ├── fonts/                     # Custom display fonts (ArchitypeFodor.woff2)
│   ├── images/                    # Profile portrait (profile.jpg)
│   └── js/portfolio.js            # Typing animations, scroll reveals, form & chat handlers
├── appsettings.json
├── Dockerfile
├── docker-compose.yml
├── package.json
└── Program.cs
```

---

## Getting Started (Local Development)

### Prerequisites

- [.NET 10.0 SDK](https://dotnet.microsoft.com/download)
- [Node.js 22+ LTS](https://nodejs.org/)

### 1. Clone the Repository

```bash
git clone [https://github.com/leiandrei/WebPortfolio.git](https://github.com/leiandrei/WebPortfolio.git)
cd WebPortfolio
```

### 2. Install Frontend Dependencies & Compile CSS

```bash
npm install
npm run css:build
```

### 3. Configure Application Settings & Secrets

Update non-sensitive values (`CvGoogleDriveUrl`, `SenderEmail`, `RecipientEmail`, and `Model`) in `appsettings.json`, then store your credentials locally using **.NET User Secrets** so they remain outside source control:

```bash
dotnet user-secrets init
dotnet user-secrets set "GmailSettings:AppPassword" "your16chargmailapppassword"
dotnet user-secrets set "GroqSettings:ApiKey" "gsk_your_actual_groq_api_key"
```

### 4. Run with Hot Reload

Start the Tailwind CSS watcher and ASP.NET Core server in two terminals:

```bash
# Terminal 1: Watch Razor views and recompile Tailwind utilities on save
npm run css:watch

# Terminal 2: Start ASP.NET Core MVC
dotnet watch
```

---

## Docker Deployment

### 1. Create a `.env` File

Create a `.env` file in the project root alongside `docker-compose.yml`:

```env
GMAIL_APP_PASSWORD=your16chargmailapppassword
GROQ_API_KEY=gsk_your_actual_groq_api_key
```

### 2. Build and Start the Container

```bash
docker compose up --build -d
```
---