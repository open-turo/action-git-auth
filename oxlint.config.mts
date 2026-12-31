import { defineConfig } from "oxlint"

/**
 * Lint config for action-git-auth, run by oxlint (`npm run lint:oxlint`).
 *
 * The proposed `@open-turo/oxlint-config` package does not exist yet, so the
 * first part of this file ("Shared rules") spells out, as oxlint rules, what
 * `@open-turo/eslint-config-typescript` 24.1.0 enabled here with
 * `{ testFramework: "vitest", typescript: false }`. Once that package exists,
 * the shared part becomes a call to it and only the "action-git-auth" part
 * stays.
 *
 * Differences from the ESLint config, as RFC-502 proposes:
 * - sonarjs is off, except cognitive complexity (complexity/complexity).
 * - Formatting is not linted: oxfmt formats (`npm run format`).
 * - JSON files are not linted (eslint-plugin-json is dropped).
 * - No oxlint equivalent, dropped: import/no-extraneous-dependencies,
 *   import/no-unresolved, no-octal, no-dupe-args, n/no-extraneous-import,
 *   n/no-extraneous-require, n/no-missing-require, n/no-unpublished-import
 *   and n/no-unpublished-require.
 * - unicorn/no-array-push-push is replaced by the native
 *   unicorn/prefer-single-call.
 * - No type-aware rules: this repo is JavaScript (`typescript: false`), so
 *   oxlint-tsgolint is not installed.
 */

// Shared rules (stand-in for @open-turo/oxlint-config)

/** Every file: ESLint core, import, node and unicorn rules. */
const sharedRules = {
    "constructor-super": "error",
    "for-direction": "error",
    "getter-return": "error",
    "import/export": "error",
    "import/no-default-export": "error",
    "import/no-duplicates": "warn",
    "import/no-named-as-default": "warn",
    "import/no-named-as-default-member": "warn",
    "no-async-promise-executor": "error",
    "no-case-declarations": "error",
    "no-class-assign": "error",
    "no-compare-neg-zero": "error",
    "no-cond-assign": "error",
    "no-const-assign": "error",
    "no-constant-binary-expression": "error",
    "no-constant-condition": "error",
    "no-control-regex": "error",
    "no-debugger": "error",
    "no-delete-var": "error",
    "no-dupe-class-members": "error",
    "no-dupe-else-if": "error",
    "no-dupe-keys": "error",
    "no-duplicate-case": "error",
    "no-empty": "error",
    "no-empty-character-class": "error",
    "no-empty-pattern": "error",
    "no-empty-static-block": "error",
    "no-ex-assign": "error",
    "no-extra-boolean-cast": "error",
    "no-fallthrough": "error",
    "no-func-assign": "error",
    "no-global-assign": "error",
    "no-import-assign": "error",
    "no-invalid-regexp": "error",
    "no-irregular-whitespace": "error",
    "no-loss-of-precision": "error",
    "no-misleading-character-class": "error",
    "no-new-native-nonconstructor": "error",
    "no-nonoctal-decimal-escape": "error",
    "no-obj-calls": "error",
    "no-prototype-builtins": "error",
    "no-redeclare": "error",
    "no-regex-spaces": "error",
    "no-self-assign": "error",
    "no-setter-return": "error",
    "no-shadow-restricted-names": "error",
    "no-sparse-arrays": "error",
    "no-this-before-super": "error",
    "no-undef": "error",
    "no-unreachable": "error",
    "no-unsafe-finally": "error",
    "no-unsafe-negation": "error",
    "no-unsafe-optional-chaining": "error",
    "no-unused-labels": "error",
    "no-unused-private-class-members": "error",
    "no-unused-vars": "error",
    "no-useless-backreference": "error",
    "no-useless-catch": "error",
    "no-useless-escape": "error",
    "no-with": "error",
    "node/no-exports-assign": "error",
    "require-yield": "error",
    "unicorn/catch-error-name": "error",
    "unicorn/consistent-empty-array-spread": "error",
    "unicorn/consistent-existence-index-check": "error",
    "unicorn/consistent-function-scoping": "error",
    "unicorn/error-message": "error",
    "unicorn/escape-case": "error",
    "unicorn/explicit-length-check": "error",
    "unicorn/filename-case": "error",
    "unicorn/import-style": "error",
    "unicorn/new-for-builtins": "error",
    "unicorn/no-abusive-eslint-disable": "error",
    "unicorn/no-anonymous-default-export": "error",
    "unicorn/no-array-for-each": "error",
    "unicorn/no-array-method-this-argument": "error",
    "unicorn/no-array-reduce": "error",
    "unicorn/no-await-expression-member": "error",
    "unicorn/no-await-in-promise-methods": "error",
    "unicorn/no-console-spaces": "error",
    "unicorn/no-document-cookie": "error",
    "unicorn/no-empty-file": "error",
    "unicorn/no-hex-escape": "error",
    "unicorn/no-instanceof-array": "error",
    "unicorn/no-invalid-fetch-options": "error",
    "unicorn/no-invalid-remove-event-listener": "error",
    "unicorn/no-length-as-slice-end": "error",
    "unicorn/no-lonely-if": "error",
    "unicorn/no-magic-array-flat-depth": "error",
    "unicorn/no-negated-condition": "error",
    "unicorn/no-negation-in-equality-check": "error",
    "unicorn/no-new-array": "error",
    "unicorn/no-new-buffer": "error",
    "unicorn/no-null": "error",
    "unicorn/no-object-as-default-parameter": "error",
    "unicorn/no-process-exit": "error",
    "unicorn/no-single-promise-in-promise-methods": "error",
    "unicorn/no-static-only-class": "error",
    "unicorn/no-thenable": "error",
    "unicorn/no-this-assignment": "error",
    "unicorn/no-typeof-undefined": "error",
    "unicorn/no-unnecessary-await": "error",
    "unicorn/no-unreadable-array-destructuring": "error",
    "unicorn/no-unreadable-iife": "error",
    "unicorn/no-useless-fallback-in-spread": "error",
    "unicorn/no-useless-length-check": "error",
    "unicorn/no-useless-promise-resolve-reject": "error",
    "unicorn/no-useless-spread": "error",
    "unicorn/no-useless-switch-case": "error",
    "unicorn/no-useless-undefined": "error",
    "unicorn/no-zero-fractions": "error",
    "unicorn/numeric-separators-style": "error",
    "unicorn/prefer-add-event-listener": "error",
    "unicorn/prefer-array-find": "error",
    "unicorn/prefer-array-flat": "error",
    "unicorn/prefer-array-flat-map": "error",
    "unicorn/prefer-array-index-of": "error",
    "unicorn/prefer-array-some": "error",
    "unicorn/prefer-at": "error",
    "unicorn/prefer-blob-reading-methods": "error",
    "unicorn/prefer-code-point": "error",
    "unicorn/prefer-date-now": "error",
    "unicorn/prefer-default-parameters": "error",
    "unicorn/prefer-dom-node-append": "error",
    "unicorn/prefer-dom-node-dataset": "error",
    "unicorn/prefer-dom-node-remove": "error",
    "unicorn/prefer-dom-node-text-content": "error",
    "unicorn/prefer-event-target": "error",
    "unicorn/prefer-export-from": "error",
    "unicorn/prefer-global-this": "error",
    "unicorn/prefer-includes": "error",
    "unicorn/prefer-keyboard-event-key": "error",
    "unicorn/prefer-logical-operator-over-ternary": "error",
    "unicorn/prefer-math-min-max": "error",
    "unicorn/prefer-math-trunc": "error",
    "unicorn/prefer-modern-dom-apis": "error",
    "unicorn/prefer-modern-math-apis": "error",
    "unicorn/prefer-module": "error",
    "unicorn/prefer-native-coercion-functions": "error",
    "unicorn/prefer-negative-index": "error",
    "unicorn/prefer-node-protocol": "error",
    "unicorn/prefer-number-properties": "error",
    "unicorn/prefer-object-from-entries": "error",
    "unicorn/prefer-optional-catch-binding": "error",
    "unicorn/prefer-prototype-methods": "error",
    "unicorn/prefer-query-selector": "error",
    "unicorn/prefer-reflect-apply": "error",
    "unicorn/prefer-regexp-test": "error",
    "unicorn/prefer-set-has": "error",
    "unicorn/prefer-set-size": "error",
    "unicorn/prefer-single-call": "error",
    "unicorn/prefer-spread": "error",
    "unicorn/prefer-string-raw": "error",
    "unicorn/prefer-string-replace-all": "error",
    "unicorn/prefer-string-slice": "error",
    "unicorn/prefer-string-starts-ends-with": "error",
    "unicorn/prefer-string-trim-start-end": "error",
    "unicorn/prefer-structured-clone": "error",
    "unicorn/prefer-ternary": "error",
    "unicorn/prefer-top-level-await": "error",
    "unicorn/prefer-type-error": "error",
    "unicorn/relative-url-style": "error",
    "unicorn/require-array-join-separator": "error",
    "unicorn/require-number-to-fixed-digits-argument": "error",
    "unicorn/switch-case-braces": "error",
    "unicorn/text-encoding-identifier-case": "error",
    "unicorn/throw-new-error": "error",
    "use-isnan": "error",
    "valid-typeof": "error",
}

/** perfectionist has no native port: it runs as a JS plugin (recommended-natural). */
const perfectionistRules = {
    "perfectionist/sort-array-includes": [
        "error",
        {
            order: "asc",
            type: "natural",
        },
    ],
    "perfectionist/sort-classes": [
        "error",
        {
            order: "asc",
            type: "natural",
        },
    ],
    "perfectionist/sort-decorators": [
        "error",
        {
            order: "asc",
            type: "natural",
        },
    ],
    "perfectionist/sort-enums": [
        "error",
        {
            order: "asc",
            type: "natural",
        },
    ],
    "perfectionist/sort-export-attributes": [
        "error",
        {
            order: "asc",
            type: "natural",
        },
    ],
    "perfectionist/sort-exports": [
        "error",
        {
            order: "asc",
            type: "natural",
        },
    ],
    "perfectionist/sort-heritage-clauses": [
        "error",
        {
            order: "asc",
            type: "natural",
        },
    ],
    "perfectionist/sort-import-attributes": [
        "error",
        {
            order: "asc",
            type: "natural",
        },
    ],
    "perfectionist/sort-imports": [
        "error",
        {
            order: "asc",
            type: "natural",
        },
    ],
    "perfectionist/sort-interfaces": [
        "error",
        {
            order: "asc",
            type: "natural",
        },
    ],
    "perfectionist/sort-intersection-types": [
        "error",
        {
            order: "asc",
            type: "natural",
        },
    ],
    "perfectionist/sort-jsx-props": [
        "error",
        {
            order: "asc",
            type: "natural",
        },
    ],
    "perfectionist/sort-maps": [
        "error",
        {
            order: "asc",
            type: "natural",
        },
    ],
    "perfectionist/sort-modules": [
        "error",
        {
            order: "asc",
            type: "natural",
        },
    ],
    "perfectionist/sort-named-exports": [
        "error",
        {
            order: "asc",
            type: "natural",
        },
    ],
    "perfectionist/sort-named-imports": [
        "error",
        {
            order: "asc",
            type: "natural",
        },
    ],
    "perfectionist/sort-object-types": [
        "error",
        {
            order: "asc",
            type: "natural",
        },
    ],
    "perfectionist/sort-objects": [
        "error",
        {
            order: "asc",
            type: "natural",
        },
    ],
    "perfectionist/sort-sets": [
        "error",
        {
            order: "asc",
            type: "natural",
        },
    ],
    "perfectionist/sort-switch-case": [
        "error",
        {
            order: "asc",
            type: "natural",
        },
    ],
    "perfectionist/sort-union-types": [
        "error",
        {
            order: "asc",
            type: "natural",
        },
    ],
    "perfectionist/sort-variable-declarations": [
        "error",
        {
            order: "asc",
            type: "natural",
        },
    ],
}

/** unicorn rules oxlint has not ported, run from eslint-plugin-unicorn as a JS plugin. A JS plugin cannot reuse the native plugin's name. */
const unicornJsRules = {
    "unicorn-js/expiring-todo-comments": "error",
    "unicorn-js/no-for-loop": "error",
    "unicorn-js/no-unnecessary-polyfills": "error",
    "unicorn-js/prefer-switch": "error",
    "unicorn-js/prevent-abbreviations": "error",
}

/** eslint-plugin-n rules oxlint has not ported, run as a JS plugin. The RFC drops n/no-extraneous-*, n/no-missing-require and n/no-unpublished-*. */
const nJsRules = {
    "n/hashbang": "error",
    "n/no-deprecated-api": "error",
    "n/no-process-exit": "error",
    "n/no-unsupported-features/es-builtins": "error",
    "n/no-unsupported-features/node-builtins": "error",
    "n/process-exit-as-throw": "error",
}

/** Replaces sonarjs/cognitive-complexity (the rest of sonarjs is dropped). The cyclomatic limit is set so high it never reports. */
const complexityRules = {
    "complexity/complexity": [
        "error",
        {
            cognitive: 25,
            cyclomatic: 1000,
        },
    ],
}

/** Test files: the test framework plugin's recommended rules plus the shared config's additions. */
const sharedTestRules = {
    "vitest/expect-expect": "error",
    "vitest/no-commented-out-tests": "error",
    "vitest/no-conditional-expect": "error",
    "vitest/no-disabled-tests": "warn",
    "vitest/no-focused-tests": "error",
    "vitest/no-identical-title": "error",
    "vitest/no-import-node-test": "error",
    "vitest/no-interpolation-in-snapshots": "error",
    "vitest/no-mocks-import": "error",
    "vitest/no-standalone-expect": "error",
    "vitest/no-unneeded-async-expect-function": "error",
    "vitest/prefer-called-exactly-once-with": "error",
    "vitest/require-local-test-context-for-concurrent-snapshots": "error",
    "vitest/valid-describe-callback": "error",
    "vitest/valid-expect": "error",
    "vitest/valid-expect-in-promise": "error",
    "vitest/valid-title": "error",
}

const vitestGlobals = {
    afterAll: "writable",
    afterEach: "writable",
    assert: "writable",
    assertType: "writable",
    beforeAll: "writable",
    beforeEach: "writable",
    chai: "writable",
    describe: "writable",
    expect: "writable",
    expectTypeOf: "writable",
    it: "writable",
    onTestFailed: "writable",
    onTestFinished: "writable",
    suite: "writable",
    test: "writable",
    vi: "writable",
    vitest: "writable",
}

const TEST_FILES = [
    "**/__tests__/**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}",
    "**/*.{spec,test}.{js,jsx,mjs,cjs,ts,tsx,mts,cts}",
]

export default defineConfig({
    categories: { correctness: "off" },
    env: { builtin: true, es2024: true, node: true },
    ignorePatterns: [
        "**/.yalc/**",
        "**/dist/**",
        "lib/**",
        "reports/**",
        "coverage/**",
        "vitest.config.js",
    ],
    jsPlugins: [
        "eslint-plugin-n",
        "eslint-plugin-perfectionist",
        "oxlint-plugin-complexity",
        { name: "unicorn-js", specifier: "eslint-plugin-unicorn" },
    ],
    options: { reportUnusedDisableDirectives: "error" },
    overrides: [
        { files: TEST_FILES, globals: vitestGlobals, rules: sharedTestRules },
        {
            // Tools like Vitest require default exports in their config files
            files: ["*.config.{js,jsx,mjs,cjs,ts,tsx,mts,cts}"],
            rules: { "import/no-default-export": "off" },
        },

        // action-git-auth: nothing repo-specific is left. The only ESLint
        // override turned off n/no-unpublished-import for tests and config
        // files, and that rule is dropped.
    ],
    plugins: ["eslint", "import", "node", "unicorn", "vitest"],
    rules: {
        ...sharedRules,
        ...perfectionistRules,
        ...unicornJsRules,
        ...nJsRules,
        ...complexityRules,
    },
})
