import js from "@eslint/js";
import globals from "globals";

export default [
    { ignores: ["node_modules/", "dist/", "build/", "eslint.config.js", "webpack.dev.js", "webpack.prod.js"] },

    {
        files: ["**/*.js", "**/*.mjs", "**/*.cjs"],
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "module",
            globals: { ...globals.browser, ...globals.node },
        },
        rules: {
            ...js.configs.recommended.rules,
            "no-unused-vars": "warn",
            "no-console": "off",
            "semi": ["error", "always"],
            "quotes": ["error", "single"],
        },
    },

    {
        files: ["**/*.test.js", "**/__tests__/**/*.js"],
        languageOptions: {
            globals: { ...globals.jest },
        },
    },
];