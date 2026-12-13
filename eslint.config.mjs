import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

// Features expose a public entry point (src/features/<name>/index.ts).
const featureEntryPattern = {
  group: ["@/features/*/*"],
  message:
    "Import from the feature's public entry (@/features/<name>), not its internals. Inside a feature, use relative imports.",
};

// Routes read content and pass it down; features and shared code receive it as props.
const contentPattern = {
  group: ["@content/*"],
  message:
    "Only routes (src/app) import content. Pass it to features and components as props.",
};

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      "no-restricted-imports": ["error", { patterns: [featureEntryPattern] }],
    },
  },
  {
    files: ["src/features/**", "src/components/**", "src/lib/**"],
    rules: {
      "no-restricted-imports": [
        "error",
        { patterns: [featureEntryPattern, contentPattern] },
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
