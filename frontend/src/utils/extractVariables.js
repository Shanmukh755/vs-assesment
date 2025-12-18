/**
 * Extract variables from text in the format {{variableName}}
 *
 * Rules:
 * - Variable names must be valid JavaScript identifiers
 * - Must start with letter, $, or _
 * - Can contain letters, numbers, $, _
 * - Returns unique variable names
 *
 * Example:
 * "Hello {{name}}, welcome to {{city}}"
 * => ["name", "city"]
 */
export function extractVariables(text) {
  if (!text) return [];

  // Regex: {{ followed by valid JS identifier followed by }}
  const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;

  const matches = [...text.matchAll(regex)];
  const variables = matches.map((match) => match[1]);

  // Return unique variables only
  return [...new Set(variables)];
}
