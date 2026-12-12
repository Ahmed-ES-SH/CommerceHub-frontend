// DESIGN.md, The Equal Languages Rule: every interface string exists in both
// languages. Translations live in app/translations/<locale>/<namespace>.json.
// This check fails when:
// - a namespace file exists in one locale folder but not the other,
// - a key is missing from either file, or a value is empty or not text,
// - a plural entry lacks a category its locale needs (Intl.PluralRules),
// - a namespace has no type line in app/lib/global/translations.ts.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = "app/translations";
const REGISTRY = "app/lib/global/translations.ts";
const LOCALES = ["en", "ar"];
const PLURAL_CATEGORIES = new Set(["zero", "one", "two", "few", "many", "other"]);

const problems = [];

// A plural entry is an object keyed only by CLDR plural categories, with "other".
function isPlural(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const keys = Object.keys(value);
  return keys.includes("other") && keys.every((key) => PLURAL_CATEGORIES.has(key));
}

// Flattens a namespace to "path" → value; plural entries become one "path[plural]".
function flatten(value, prefix, out) {
  if (isPlural(value)) {
    out.set(`${prefix}[plural]`, value);
  } else if (value && typeof value === "object" && !Array.isArray(value)) {
    for (const [key, child] of Object.entries(value)) {
      flatten(child, prefix ? `${prefix}.${key}` : key, out);
    }
  } else {
    out.set(prefix, value);
  }
  return out;
}

function namespacesOf(locale) {
  const dir = join(ROOT, locale);
  if (!existsSync(dir)) {
    problems.push(`${dir}/ is missing`);
    return new Set();
  }
  return new Set(
    readdirSync(dir)
      .filter((name) => name.endsWith(".json"))
      .map((name) => name.slice(0, -".json".length)),
  );
}

function isText(value) {
  return typeof value === "string" && value.trim() !== "";
}

const namespaces = Object.fromEntries(LOCALES.map((locale) => [locale, namespacesOf(locale)]));
const allNamespaces = new Set(LOCALES.flatMap((locale) => [...namespaces[locale]]));
const registry = readFileSync(REGISTRY, "utf8");
let keyCount = 0;

for (const namespace of allNamespaces) {
  const missingIn = LOCALES.filter((locale) => !namespaces[locale].has(namespace));
  if (missingIn.length) {
    for (const locale of missingIn) problems.push(`${ROOT}/${locale}/${namespace}.json is missing`);
    continue;
  }
  if (!registry.includes(`/translations/en/${namespace}.json")`)) {
    problems.push(`${REGISTRY}: add a "${namespace}" line to the Messages type`);
  }

  const files = Object.fromEntries(
    LOCALES.map((locale) => {
      const path = join(ROOT, locale, `${namespace}.json`);
      return [locale, flatten(JSON.parse(readFileSync(path, "utf8")), "", new Map())];
    }),
  );

  for (const locale of LOCALES) {
    const file = `${locale}/${namespace}.json`;
    const required = new Intl.PluralRules(locale).resolvedOptions().pluralCategories;
    for (const [key, value] of files[locale]) {
      if (key.endsWith("[plural]")) {
        for (const category of required) {
          if (!isText(value[category])) problems.push(`${file}: "${key}" needs "${category}"`);
        }
        for (const [category, form] of Object.entries(value)) {
          if (!isText(form)) problems.push(`${file}: "${key}.${category}" is empty or not text`);
        }
      } else if (!isText(value)) {
        problems.push(`${file}: "${key}" is empty or not text`);
      }
      for (const other of LOCALES) {
        if (other !== locale && !files[other].has(key)) {
          problems.push(`${other}/${namespace}.json: missing "${key}" (present in ${file})`);
        }
      }
    }
  }
  keyCount += files.en.size;
}

if (problems.length) {
  for (const problem of problems) console.error(problem);
  process.exit(1);
}
console.log(
  `check:translations passed: ${allNamespaces.size} namespaces, ${keyCount} keys in ${LOCALES.join(" and ")}.`,
);
