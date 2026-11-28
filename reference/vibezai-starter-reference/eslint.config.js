import js from "@eslint/js";
import tseslint from "typescript-eslint";

const featureBoundary = {
  patterns: [
    {
      group: ["**/features/*/*"],
      message: "Import a feature only through its public index.ts.",
    },
  ],
};

export default tseslint.config(
  { ignores: ["node_modules", "public"] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    rules: {
      "@typescript-eslint/no-explicit-any": "error",
      "no-console": "error",
      "max-lines": ["error", { max: 300 }],
      "max-lines-per-function": ["error", { max: 50 }],
      "no-restricted-imports": ["error", featureBoundary],
    },
  },
  {
    files: ["**/*.test.ts"],
    rules: { "max-lines-per-function": "off" },
  },
);
