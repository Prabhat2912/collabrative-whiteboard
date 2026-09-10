import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = [
  {
    ignores: [
      ".next/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
      "convex/_generated/**",
      ".agent/**",
      ".cursor/**",
      ".gemini/**",
      ".opencode/**",
    ],
  },
  ...nextVitals,
  ...nextTs,
];

export default eslintConfig;
