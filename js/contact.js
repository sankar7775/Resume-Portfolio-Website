(() => {
  const form=document.getElementById("contactForm");
  const feedback=document.getElementById("formFeedback");
  const STORAGE_KEY="portfolio_messages";
  function readMessages(){
    try{const value=JSON.parse(localStorage.getItem(STORAGE_KEY)||"[]");return Array.isArray(value)?value:[];}
    catch(error){return [];}
  }
  form.addEventListener("submit",event=>{
    event.preventDefault();
    const name=document.getElementById("contactName").value.trim();
    const email=document.getElementById("contactEmail").value.trim();
    const subject=document.getElementById("contactSubject").value.trim();
    const message=document.getElementById("contactMessage").value.trim();
    if(name.length<2||!/^\S+@\S+\.\S+$/.test(email)||subject.length<2||message.length<5){
      feedback.textContent="Please complete every field with valid details.";return;
    }
    const response={id:"MSG-"+crypto.randomUUID(),name,email,subject,message,createdAt:new Date().toISOString()};
    const messages=readMessages();
    messages.push(response);
    try{
      localStorage.setItem(STORAGE_KEY,JSON.stringify(messages));
      feedback.textContent="Thank you! Your message has been saved in this browser.";
      form.reset();
      document.dispatchEvent(new CustomEvent("portfolio:messages-updated"));
    }catch(error){feedback.textContent="Unable to save this message in browser storage. Please try again.";}
  });
  window.PortfolioMessages={readMessages};
})();
