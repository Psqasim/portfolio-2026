/** Fills `{name}` placeholders: fill("Hi {name}", { name: "Ada" }). */
export function fill(text: string, values: Record<string, string>): string {
  return text.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);
}
