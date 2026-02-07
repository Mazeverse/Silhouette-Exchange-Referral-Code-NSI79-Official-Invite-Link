(function () {
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  const toast = $("#toast");
  function showToast(msg){
    toast.textContent = msg;
    toast.style.opacity = "1";
    clearTimeout(showToast._t);
    showToast._t = setTimeout(()=>{ toast.textContent = ""; }, 1800);
  }

  async function copyText(text){
    try{
      await navigator.clipboard.writeText(text);
      return true;
    }catch(e){
      // fallback
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    }
  }

  $("#copyCodeBtn").addEventListener("click", async ()=>{
    const ok = await copyText($("#refCode").textContent.trim());
    showToast(ok ? "Copied referral code." : "Copy failed. Please copy manually.");
  });

  $("#copyLinkBtn").addEventListener("click", async ()=>{
    const ok = await copyText($("#inviteLink").value.trim());
    showToast(ok ? "Copied invite link." : "Copy failed. Please copy manually.");
  });

  // Language toggle: keep English as default, Japanese as optional.
  const chips = $$(".chip");
  const panes = $$("[data-langpane]");

  function setLang(lang){
    chips.forEach(c=>{
      const on = c.dataset.lang === lang;
      c.classList.toggle("active", on);
      c.setAttribute("aria-pressed", on ? "true" : "false");
    });
    panes.forEach(p=>{
      p.classList.toggle("hidden", p.dataset.langpane !== lang);
    });
  }

  chips.forEach(c=>{
    c.addEventListener("click", ()=> setLang(c.dataset.lang));
  });
})();