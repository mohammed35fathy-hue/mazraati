(function(){var r=document.documentElement,LS=null;try{LS=localStorage}catch(e){}
try{var t=LS?LS.getItem("mz_theme"):"light",l=LS?LS.getItem("mz_lang"):"ar";r.setAttribute("data-mz-theme",t||"light");r.setAttribute("data-mz-lang",l||"ar");r.lang=(l==="en")?"en":"ar"}catch(e){}
function put(k,v){try{LS&&LS.setItem(k,v)}catch(e){}}
var MOON='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
var SUN='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
function paint(){var en=r.getAttribute("data-mz-lang")==="en",dk=r.getAttribute("data-mz-theme")==="dark";
 var bL=document.getElementById("mz-e-lang"),bT=document.getElementById("mz-e-theme");if(!bL||!bT)return;
 bL.textContent=en?"عربي":"EN";bL.setAttribute("lang",en?"ar":"en");bL.setAttribute("aria-label",en?"التبديل إلى العربية":"Switch to English");
 bT.innerHTML=dk?SUN:MOON;bT.setAttribute("aria-pressed",dk?"true":"false");bT.setAttribute("aria-label",en?(dk?"Switch to light mode":"Switch to night mode"):(dk?"التبديل إلى الوضع النهاري":"التبديل إلى الوضع الليلي"));
 var m=document.querySelector('meta[name=theme-color]');if(m)m.setAttribute("content",dk?"#0E1511":"#F2F5EF");}
function hide(){try{var el=document.getElementById("mz-tools-early");if(!el)return;var real=document.getElementById("mz-theme-btn");if(real&&real!==document.getElementById("mz-e-theme"))el.style.display="none"}catch(e){}}
function init(){var bL=document.getElementById("mz-e-lang"),bT=document.getElementById("mz-e-theme");
 if(bL)bL.onclick=function(){var n=(r.getAttribute("data-mz-lang")==="en")?"ar":"en";r.setAttribute("data-mz-lang",n);r.lang=(n==="en")?"en":"ar";put("mz_lang",n);paint()};
 if(bT)bT.onclick=function(){var n=(r.getAttribute("data-mz-theme")==="dark")?"light":"dark";r.setAttribute("data-mz-theme",n);put("mz_theme",n);paint()};
 paint();var n=0,iv=setInterval(function(){hide();if(++n>1200)clearInterval(iv)},500);}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
window.addEventListener("load",function(){paint();hide()});
})();
