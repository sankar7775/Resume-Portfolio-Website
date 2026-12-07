(() => {
  const loginForm = document.getElementById("adminLoginForm");
  const feedback = document.getElementById("adminFeedback");
  const panel = document.getElementById("responsesPanel");
  const list = document.getElementById("responsesList");
  let adminPassword = "";

  function formatDate(value) {
    const date = value instanceof Date ? value : new Date(value);
    return Number.isNaN(date.getTime()) ? "—" : date.toLocaleString();
  }

  function render(messages) {
    list.replaceChildren();
    if (!messages.length) {
      const empty = document.createElement("p");
      empty.className = "muted";
      empty.textContent = "No messages have been received yet.";
      list.appendChild(empty);
      return;
    }

    messages.slice().reverse().forEach(item => {
      const card = document.createElement("article");
      card.className = "response-card";
      const title = document.createElement("h4");
      title.textContent = item.subject || "(No subject)";
      const meta = document.createElement("div");
      meta.className = "response-meta";
      meta.textContent = [item.name, item.email, formatDate(item.createdAt), item.status || "New"].join(" · ");
      const message = document.createElement("p");
      message.textContent = item.message || "";
      const reference = document.createElement("div");
      reference.className = "response-meta";
      reference.textContent = "Reference: " + (item.responseId || "—");
      card.append(title, meta, message, reference);
      list.appendChild(card);
    });
  }

  async function loadMessages(password) {
    const result = await window.PortfolioBackend.sendToPortfolioBackend({
      action: "getMessages",
      password
    });
    return result.messages || [];
  }

  loginForm.addEventListener("submit", async event => {
    event.preventDefault();
    adminPassword = document.getElementById("adminPassword").value;
    feedback.textContent = "Checking password…";
    const button = loginForm.querySelector('button[type="submit"]');
    button.disabled = true;
    try {
      const messages = await loadMessages(adminPassword);
      feedback.textContent = "";
      loginForm.hidden = true;
      panel.hidden = false;
      document.getElementById("adminPassword").value = "";
      render(messages);
    } catch (error) {
      adminPassword = "";
      feedback.textContent = error.message || "Unable to sign in. Check your password and try again.";
    } finally {
      button.disabled = false;
    }
  });

  document.getElementById("logoutAdmin").addEventListener("click", () => {
    adminPassword = "";
    panel.hidden = true;
    loginForm.hidden = false;
    document.getElementById("adminPassword").value = "";
    feedback.textContent = "";
  });
})();
