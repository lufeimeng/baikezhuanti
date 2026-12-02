/* V6：移动导航、六类专题内容的全部展开/收起。 */
(() => {
  "use strict";
  document.documentElement.classList.add("js-ready");
  const nav=document.getElementById("main-nav");
  const toggle=document.querySelector(".menu-toggle");
  const mobile=window.matchMedia("(max-width:860px)");
  function setMenu(open,focus=false){
    const expanded=mobile.matches&&open;
    nav.classList.toggle("is-open",expanded);
    toggle.setAttribute("aria-expanded",String(expanded));
    toggle.setAttribute("aria-label",expanded?"关闭导航":"打开导航");
    if(focus)toggle.focus();
  }
  toggle.addEventListener("click",()=>setMenu(toggle.getAttribute("aria-expanded")!=="true"));
  nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>setMenu(false)));
  mobile.addEventListener("change",()=>setMenu(false));
  document.addEventListener("click",event=>{if(!event.target.closest(".site-header"))setMenu(false);});
  document.addEventListener("keydown",event=>{
    if(event.key==="Escape"&&toggle.getAttribute("aria-expanded")==="true")setMenu(false,true);
  });
  const expandButton=document.querySelector(".expand-toggle");
  const rows=Array.from(document.querySelectorAll(".content-row"));
  function syncButton(){
    const allOpen=rows.every(row=>row.open);
    expandButton.textContent=allOpen?"收起全部内容":"展开全部内容";
    expandButton.dataset.mode=allOpen?"collapse":"expand";
  }
  expandButton.addEventListener("click",()=>{
    const open=!rows.every(row=>row.open);
    rows.forEach(row=>{row.open=open;});
    syncButton();
  });
  rows.forEach(row=>row.addEventListener("toggle",syncButton));
  syncButton();
})();
