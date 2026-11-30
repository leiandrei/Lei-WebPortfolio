// Contact form only — menu, typing, reveal and the chatbot now live in site.js
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contact-form");
    const statusEl = document.getElementById("contact-status");
    const submitBtn = document.getElementById("contact-submit-btn");
    if (!form) return;

    // Terminal-style pop-up shown after a send; closes itself after 4s.
    let toastTimer;
    const showToast = (message, ok) => {
        document.querySelector(".toast-terminal")?.remove();
        clearTimeout(toastTimer);
        const t = document.createElement("div");
        t.className = "toast-terminal";
        t.dataset.state = ok ? "success" : "error";
        t.setAttribute("role", ok ? "status" : "alert");
        t.innerHTML = `<div class="toast-terminal__bar"><span>${ok ? "> mail --sent" : "> mail --failed"}</span>` +
            `<button type="button" class="toast-terminal__close" aria-label="Close">x</button></div>` +
            `<p class="toast-terminal__body"></p><div class="toast-terminal__progress"></div>`;
        t.querySelector(".toast-terminal__body").textContent = message;
        const close = () => { t.classList.remove("is-open"); setTimeout(() => t.remove(), 400); };
        t.querySelector("button").addEventListener("click", close);
        document.body.appendChild(t);
        requestAnimationFrame(() => t.classList.add("is-open"));
        toastTimer = setTimeout(close, 4000);
    };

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
            const ok = response.ok && result.success;
            showToast(ok ? "Message sent! Lei will get back to you soon." : (result.message || "[err] Message could not be sent."), ok);
            if (ok) { form.reset(); statusEl.textContent = ""; }
        } catch {
            statusEl.textContent = "[err] Network failure while sending message.";
            showToast("[err] Network failure while sending message.", false);
        } finally {
            submitBtn.disabled = false;
        }
    });
});
