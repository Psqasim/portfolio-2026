// Lists every text of a language as [path, text]. Shared by the font builder,
// the review list and the tests.

/**
 * Flattens { ui: { nav: { home: "Home" } } } to [["ui.nav.home", "Home"]].
 * @param {unknown} value
 * @returns {[string, string][]}
 */
export function listTexts(value, path = "") {
  if (typeof value === "string") return [[path, value]];
  if (value === null || typeof value !== "object") return [];
  return Object.entries(value).flatMap(([key, child]) =>
    listTexts(child, path ? `${path}.${key}` : key),
  );
}

/**
 * Characters the site's own font must have: everything outside Latin.
 * @param {[string, string][]} texts
 */
export function scriptCharacters(texts) {
  const all = texts.map(([, text]) => text).join("");
  return [...new Set(all)]
    .filter((char) => /[\u0600-\u06ff\u200f\u3000-\u30ff\u4e00-\u9fff\uff00-\uffef]/.test(char))
    .sort()
    .join("");
}
