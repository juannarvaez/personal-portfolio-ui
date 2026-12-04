/**
 * Commit message rules from docs/CODE_STANDARS.md, section 11.
 * Extends Conventional Commits, which already rejects a capitalized description
 * and a trailing period.
 */
export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      ['feat', 'fix', 'refactor', 'perf', 'test', 'docs', 'style', 'chore', 'ci', 'build'],
    ],
    'header-max-length': [2, 'always', 72],
  },
}
