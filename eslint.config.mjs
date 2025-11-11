import globals from "@bonniernews/eslint-config/globals";
import ignoresConfig from "@bonniernews/eslint-config/ignores";
import jsConfig from "@bonniernews/eslint-config/js";
import jsxConfig from "@bonniernews/eslint-config/jsx";
import testJsConfig from "@bonniernews/eslint-config/test-js";

export default [
  {
    ...jsConfig,
    plugins: { ...jsConfig.plugins },
    rules: {
      ...jsConfig.rules,
      "no-unused-vars": [ "error", { caughtErrors: "none" } ],
      "@bonniernews/typescript-rules/disallow-class-extends": "off",
    },
  },
  {
    ...jsxConfig,
    settings: {
      ...jsxConfig.settings,
      react: {
        pragma: "Preact",
        version: "16.0",
      },
    },
    rules: {
      ...jsxConfig.rules,
      "react/jsx-curly-spacing": "off",
      "react/no-unescaped-entities": "off",
    },
  },
  {
    ...ignoresConfig,
    ignores: ignoresConfig.ignores
      .map((p) => p.replace(/^(\w)/, "**/$1")),
  },
  {
    files: [
      "maisha/scripts/**/*.{js,mjs}",
      "packages/tools/**/*.{js,mjs}",
      "solveig/scripts/**/*.{js,mjs}",
    ],
    rules: {
      "no-console": "off",
      "no-debugger": "off",
    },
  },
  {
    files: [ "**/*.mjs" ],
    languageOptions: { sourceType: "module" },
  },
  {
    files: [
      "maisha/assets/scripts/**/*.js",
      "packages/components/**/*.mjs",
      "packages/scripts/*/**/*.js",
      "solveig/assets/scripts/**/*.js",
    ],
    languageOptions: {
      globals: globals.browser,
      sourceType: "module",
    },
  },
  {
    ...testJsConfig,
    files: [
      ...testJsConfig.files,
      "**/test/**/*.jsx",
    ],
    languageOptions: {
      ...testJsConfig.languageOptions,
      sourceType: "commonjs",
    },
    rules: {
      ...testJsConfig.rules,
      "no-unused-expressions": "off",
      "@bonniernews/typescript-rules/disallow-class-extends": "off",
    },
  },
];
