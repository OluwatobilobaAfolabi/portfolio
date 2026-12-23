/** Runs before the first paint. Asks for the loader on every full load, and
    never when reduced motion is on. Lets go by itself if the page's own scripts
    never arrive. */
export const LOADER_GATE = `(function(){try{if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;var r=document.documentElement;r.setAttribute("data-loading","");setTimeout(function(){if(!r.hasAttribute("data-loader-running"))r.removeAttribute("data-loading")},10000)}catch(e){}})();`;
