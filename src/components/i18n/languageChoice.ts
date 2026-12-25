const STORAGE_KEY = "portfolio:language";

export function rememberLanguage(code: string): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, code);
  } catch {
    // Storage may be unavailable (private mode): the link still works.
  }
}

/**
 * Runs before anything is drawn on `/`: a visitor who chose another language
 * goes straight to it. Nobody is redirected without having chosen.
 */
export function returnToChoiceScript(codes: string[]): string {
  return `try{var c=localStorage.getItem(${JSON.stringify(STORAGE_KEY)});if(location.pathname==="/"&&${JSON.stringify(codes)}.indexOf(c)>-1)location.replace("/"+c+location.search+location.hash)}catch(e){}`;
}
