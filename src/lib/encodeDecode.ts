import { Rule } from "@/db/types";

export function encodeMessage(input: string, rules: Rule[]) {
  let output = input;

  rules
    .filter((r) => r.enabled)
    .forEach((rule) => {
      if (rule.type === "keyword" && rule.trigger && rule.replacement) {
        output = output.replaceAll(rule.trigger, rule.replacement);
      }

      if (rule.type === "marker" && rule.marker) {
        output = `${output} ${rule.marker}`;
      }

      if (rule.type === "phrase" && rule.phrase) {
        output = rule.phrase;
      }
    });

  return output;
}

export function decodeMessage(input: string, rules: Rule[]) {
  for (const rule of rules.filter((r) => r.enabled)) {
    if (
      rule.type === "keyword" &&
      rule.replacement &&
      input.includes(rule.replacement)
    ) {
      return { meaning: rule.meaning, explanation: "Keyword detected" };
    }

    if (rule.type === "marker" && rule.marker && input.endsWith(rule.marker)) {
      return { meaning: rule.meaning, explanation: "Marker detected" };
    }

    if (rule.type === "phrase" && rule.phrase === input) {
      return { meaning: rule.meaning, explanation: "Exact phrase match" };
    }
  }

  return { meaning: "No hidden meaning", explanation: "No rules matched" };
}
