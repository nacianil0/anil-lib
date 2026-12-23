import { READING_VIEW_SCRIPT, VIEW_ATTRIBUTE } from "@/lib/reader/reading-view";
import { SCROLLBAR_PROBE_SCRIPT } from "@/lib/reader-layout/scrollbar-probe";

/** The persisted (or system) theme, before paint, to avoid a flash. */
const THEME_SCRIPT = `(()=>{try{var p=localStorage.getItem("anil-lib:reader-preferences:v1");var t="system";if(p){try{var o=JSON.parse(p);if(o&&o.theme)t=o.theme;}catch(e){}}else{var m=localStorage.getItem("anil-lib:theme");if(m==="dark"||m==="light")t=m;}var d=t==="dark"||(t==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d);document.documentElement.classList.toggle("sepia",t==="sepia");}catch(e){}})();`;

/** What <head> writes on <html> before the first paint: theme, reading view, scrollbars. */
export const PRE_PAINT_SCRIPT = THEME_SCRIPT + READING_VIEW_SCRIPT + SCROLLBAR_PROBE_SCRIPT;

/** The script always leaves this one, so without it <html> is not the element it wrote on. */
export const PRE_PAINT_MARK = VIEW_ATTRIBUTE;
