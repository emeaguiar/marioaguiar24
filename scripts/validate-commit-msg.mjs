/**
 * External dependencies
 */
import fs from 'fs';

const ALLOWED_TYPES = [
  'feat',
  'fix',
  'perf',
  'post',
  'docs',
  'style',
  'refactor',
  'test',
  'build',
  'ci',
  'chore',
  'revert',
];

const CONVENTIONAL_RE = new RegExp(
  `^(${ALLOWED_TYPES.join('|')})(\\([a-z0-9._/-]+\\))?!?: .+`
);

const BYPASS_PATTERNS = [/^Merge /, /^Revert "/];

function main() {
  const messageFile = process.argv[2];
  if (!messageFile) {
    process.stderr.write('ERROR: Missing commit message file path.\n');
    process.exit(1);
  }

  const content = fs.readFileSync(messageFile, 'utf8');
  const subject = content
    .split(/\r?\n/)
    .map((line) => line.trim())
    .find((line) => line.length > 0 && !line.startsWith('#'));

  if (!subject) {
    process.stderr.write('ERROR: Commit message cannot be empty.\n');
    process.exit(1);
  }

  if (BYPASS_PATTERNS.some((pattern) => pattern.test(subject))) {
    process.exit(0);
  }

  if (!CONVENTIONAL_RE.test(subject)) {
    process.stderr.write(
      [
        `ERROR: Invalid commit message: "${subject}"`,
        'Expected Conventional Commits format: <type>[optional (scope)][optional !]: <description>',
        `Allowed types: ${ALLOWED_TYPES.join(', ')}`,
        'Use "post:" for MDX blog post content (no version bump).',
        '',
      ].join('\n')
    );
    process.exit(1);
  }

  process.exit(0);
}

main();
