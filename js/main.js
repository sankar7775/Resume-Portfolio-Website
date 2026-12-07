(() => {
  const body = document.body;
  const themeButton = document.getElementById("themeToggle");
  const menuButton = document.getElementById("menuToggle");
  const nav = document.getElementById("navLinks");
  const savedTheme = localStorage.getItem("portfolio_theme");
  if (savedTheme === "dark") body.classList.add("dark");
  function updateThemeButton(){themeButton.textContent=body.classList.contains("dark")?"☀":"☾";}
  updateThemeButton();
  themeButton.addEventListener("click",()=>{
    body.classList.toggle("dark");
    localStorage.setItem("portfolio_theme",body.classList.contains("dark")?"dark":"light");
    updateThemeButton();
  });
  menuButton.addEventListener("click",()=>{
    const open=nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded",String(open));
    menuButton.textContent=open?"✕":"☰";
  });
  nav.addEventListener("click",event=>{
    if(event.target.closest("a")){nav.classList.remove("open");menuButton.setAttribute("aria-expanded","false");menuButton.textContent="☰";}
  });
  document.getElementById("year").textContent=new Date().getFullYear();
})();
