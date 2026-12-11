/**
 * Routes that always render in light mode, regardless of the visitor's
 * system or saved preference (the marketing homepage).
 */
export const FORCED_LIGHT_PATHS = ["/"];

export const COLOR_SCHEME_STORAGE_KEY = "mantine-color-scheme-value";

export const isForcedLightPath = (pathname: string | null | undefined) =>
  !!pathname && FORCED_LIGHT_PATHS.includes(pathname);

/**
 * Inline script that runs before first paint. It mirrors Mantine's
 * ColorSchemeScript but forces "light" on FORCED_LIGHT_PATHS, so the
 * homepage never flashes dark on a dark-mode system.
 */
export const colorSchemeInitScript = `(function(){try{
var forced=${JSON.stringify(FORCED_LIGHT_PATHS)};
var cs;
if(forced.indexOf(window.location.pathname)!==-1){cs="light";}else{
var s=window.localStorage.getItem(${JSON.stringify(COLOR_SCHEME_STORAGE_KEY)});
var v=s==="light"||s==="dark"||s==="auto"?s:"auto";
cs=v!=="auto"?v:(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");}
document.documentElement.setAttribute("data-mantine-color-scheme",cs);
}catch(e){}})();`;
