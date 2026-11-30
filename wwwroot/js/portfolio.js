// Contact form only — menu, typing, reveal and the chatbot now live in site.js
document.addEventListener("DOMContentLoaded", () => {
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
                headers: { "Content-Type": "application/json", "RequestVerificationToken": token },
                body: JSON.stringify(payload)
            });
            const result = await response.json();
            statusEl.textContent = result.message;
            if (response.ok && result.success) form.reset();
        } catch {
            statusEl.textContent = "[err] Network failure while sending message.";
        } finally {
            submitBtn.disabled = false;
        }
    });
});
