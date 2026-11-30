document.addEventListener("DOMContentLoaded", () => {
    initMobileMenu();
    initTypingHeaders();
    initLazyScrollReveal();
    initScrollToTop();
    initContactForm();
    initChatbot();
});

function initMobileMenu() {
    const btn = document.getElementById("mobile-menu-btn");
    const menu = document.getElementById("mobile-menu");
    const hamburger = document.getElementById("hamburger-icon");
    const closeIcon = document.getElementById("close-icon");
    const navLinks = document.querySelectorAll(".mobile-nav-link");

    if (!btn || !menu) return;

    const toggleMenu = (forceClose = false) => {
        const isHidden = menu.classList.contains("hidden");
        const shouldOpen = forceClose ? false : isHidden;

        menu.classList.toggle("hidden", !shouldOpen);
        hamburger.classList.toggle("hidden", shouldOpen);
        closeIcon.classList.toggle("hidden", !shouldOpen);
        btn.setAttribute("aria-expanded", String(shouldOpen));
    };

    btn.addEventListener("click", () => toggleMenu());
    navLinks.forEach((link) => link.addEventListener("click", () => toggleMenu(true)));
}

function initTypingHeaders() {
    const headers = document.querySelectorAll(".type-header");

    const typeElement = (el) => {
        if (el.dataset.typed === "true") return;
        el.dataset.typed = "true";

        const fullText = el.dataset.text || "";
        el.textContent = "";
        el.classList.add("typing-cursor");

        let index = 0;
        const interval = setInterval(() => {
            el.textContent += fullText.charAt(index);
            index += 1;

            if (index >= fullText.length) {
                clearInterval(interval);
                setTimeout(() => el.classList.remove("typing-cursor"), 1200);
            }
        }, 55);
    };

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    typeElement(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.35 }
    );

    headers.forEach((header) => observer.observe(header));
}

function initLazyScrollReveal() {
    const sections = document.querySelectorAll(".reveal-section");

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12 }
    );

    sections.forEach((section) => observer.observe(section));
}

function initScrollToTop() {
    const btn = document.getElementById("scroll-top-btn");
    if (!btn) return;

    btn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

function initContactForm() {
    const form = document.getElementById("contact-form");
    const statusEl = document.getElementById("contact-status");
    const submitBtn = document.getElementById("contact-submit-btn");

    if (!form) return;

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const token = form.querySelector('input[name="__RequestVerificationToken"]')?.value || "";
        const payload = {
            fullName: document.getElementById("FullName").value.trim(),
            email: document.getElementById("Email").value.trim(),
            message: document.getElementById("Message").value.trim()
        };

        submitBtn.disabled = true;
        statusEl.textContent = "> transmitting...";

        try {
            const response = await fetch("/Contact/Send", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "RequestVerificationToken": token
                },
                body: JSON.stringify(payload)
            });

            const result = await response.json();
            statusEl.textContent = result.message;

            if (response.ok && result.success) {
                form.reset();
            }
        } catch {
            statusEl.textContent = "[err] Network failure while sending message.";
        } finally {
            submitBtn.disabled = false;
        }
    });
}

function initChatbot() {
    const toggleBtn = document.getElementById("chat-toggle-btn");
    const closeBtn = document.getElementById("chat-close-btn");
    const chatWindow = document.getElementById("chat-window");
    const chatForm = document.getElementById("chat-form");
    const chatInput = document.getElementById("chat-input");
    const messagesBox = document.getElementById("chat-messages");

    if (!toggleBtn || !chatWindow || !chatForm) return;

    toggleBtn.addEventListener("click", () => {
        chatWindow.classList.toggle("hidden");
        if (!chatWindow.classList.contains("hidden")) {
            chatInput.focus();
        }
    });

    closeBtn.addEventListener("click", () => {
        chatWindow.classList.add("hidden");
    });

    const appendMessage = (prefix, text, isUser = false) => {
        const bubble = document.createElement("div");
        bubble.className = isUser ? "border border-black bg-white p-2.5" : "bg-gray-100 p-2.5";

        const label = document.createElement("span");
        label.className = "font-bold";
        label.textContent = `${prefix} `;

        const content = document.createElement("span");
        content.textContent = text;

        bubble.appendChild(label);
        bubble.appendChild(content);
        messagesBox.appendChild(bubble);
        messagesBox.scrollTop = messagesBox.scrollHeight;
        return content;
    };

    chatForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const message = chatInput.value.trim();
        if (!message) return;

        appendMessage("$ you:", message, true);
        chatInput.value = "";

        const botTextNode = appendMessage("$ bot:", "thinking...");

        try {
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message })
            });

            const data = await response.json();
            botTextNode.textContent = data.reply;
        } catch {
            botTextNode.textContent = "[err] Unable to connect to AI endpoint.";
        }

        messagesBox.scrollTop = messagesBox.scrollHeight;
    });
}