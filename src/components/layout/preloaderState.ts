export const PRELOADER_ID = "preloader";
const SEEN_KEY = "portfolio:preloader:shown";

/**
 * Runs right after the preloader's HTML, before the first paint: hides it when
 * this session has seen it, else notes when it has faded out.
 */
export const preloaderScript = `(function(){var d=document.documentElement,e=document.getElementById("${PRELOADER_ID}"),k="${SEEN_KEY}",s=false;try{s=sessionStorage.getItem(k)==="1"}catch(x){}function f(){d.dataset.preloader="done";try{sessionStorage.setItem(k,"1")}catch(x){}}if(s||!e){d.dataset.visit="return";return f()}e.addEventListener("animationend",function(v){if(v.target===e)f()})})()`;

/** True once nothing covers the page any more. */
export function preloaderDone(): boolean {
  return document.documentElement.dataset.preloader === "done";
}
