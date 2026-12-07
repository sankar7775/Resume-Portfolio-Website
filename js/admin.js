(() => {
  const loginForm=document.getElementById("adminLoginForm");
  const feedback=document.getElementById("adminFeedback");
  const panel=document.getElementById("responsesPanel");
  const list=document.getElementById("responsesList");
  const DEMO_PASSWORD="PortfolioDemo@123"; // Local learning prototype only; not secure for production.
  function render(){
    const messages=window.PortfolioMessages.readMessages();
    list.replaceChildren();
    if(!messages.length){const empty=document.createElement("p");empty.className="muted";empty.textContent="No messages saved in this browser yet.";list.appendChild(empty);return;}
    messages.slice().reverse().forEach(item=>{
      const card=document.createElement("article");card.className="response-card";
      const title=document.createElement("h4");title.textContent=item.subject;
      const meta=document.createElement("div");meta.className="response-meta";meta.textContent=item.name+" · "+item.email+" · "+new Date(item.createdAt).toLocaleString();
      const message=document.createElement("p");message.textContent=item.message;
      card.append(title,meta,message);list.appendChild(card);
    });
  }
  loginForm.addEventListener("submit",event=>{
    event.preventDefault();
    const password=document.getElementById("adminPassword").value;
    if(password!==DEMO_PASSWORD){feedback.textContent="Incorrect demo password.";return;}
    feedback.textContent="";
    loginForm.hidden=true;panel.hidden=false;render();
  });
  document.getElementById("logoutAdmin").addEventListener("click",()=>{
    panel.hidden=true;loginForm.hidden=false;document.getElementById("adminPassword").value="";
  });
  document.addEventListener("portfolio:messages-updated",()=>{if(!panel.hidden)render();});
})();
