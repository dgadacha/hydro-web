// Runs before the page paints, so the theme never flashes.
// The choice (auto, light, dark) stays in the browser: localStorage only.

export const themeStorageKey = "hydro-theme";

export const themeScript = `(function(){try{
var c=localStorage.getItem("${themeStorageKey}");
if(c!=="light"&&c!=="dark")c="auto";
var d=c==="dark"||(c==="auto"&&window.matchMedia("(prefers-color-scheme: dark)").matches);
var e=document.documentElement;e.dataset.theme=d?"dark":"light";e.dataset.themeChoice=c;
}catch(_){}})();`;
