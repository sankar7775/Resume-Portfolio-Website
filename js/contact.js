(() => {
  const form = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");
  const API_URL = "https://script.google.com/macros/s/AKfycbxlSLminabXHgjFrFDVKszpbzlcdNGowAaD2NKxZXgOUcC0j3w5iny2L2-_563MGxgkPA/exec";

  async function sendToPortfolioBackend(payload) {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      redirect: "follow"
    });
    if (!response.ok) throw new Error("Server request failed (" + response.status + ").");
    const result = await response.json();
    if (!result.success) throw new Error(result.message || "The message could not be saved.");
    return result;
  }

  form.addEventListener("submit", async event => {
    event.preventDefault();
    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const subject = document.getElementById("contactSubject").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    if (name.length < 2 || !/^\S+@\S+\.\S+$/.test(email) || subject.length < 2 || message.length < 5) {
      feedback.textContent = "Please complete every field with valid details.";
      return;
    }

    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    button.textContent = "Sending…";
    feedback.textContent = "";

    try {
      const result = await sendToPortfolioBackend({
        action: "saveMessage",
        name,
        email,
        subject,
        message
      });
      feedback.textContent = "Thank you! Your message was sent. Reference: " + result.responseId;
      form.reset();
      document.dispatchEvent(new CustomEvent("portfolio:messages-updated"));
    } catch (error) {
      feedback.textContent = error.message + " Your message was not confirmed as saved. Please try again.";
    } finally {
      button.disabled = false;
      button.innerHTML = 'Send message <span>↗</span>';
    }
  });

  window.PortfolioBackend = { sendToPortfolioBackend };
})();
