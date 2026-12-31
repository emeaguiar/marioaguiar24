/**
 * External dependencies
 */
import fs from 'fs';

const GIT_OPTIONS_WITH_VALUE = new Set([
  '-C',
  '-c',
  '--git-dir',
  '--work-tree',
  '--namespace',
  '--super-prefix',
  '--config-env',
]);

const COMMIT_OPTIONS_WITH_VALUE = new Set([
  '-m',
  '--message',
  '-F',
  '--file',
  '-c',
  '--reedit-message',
  '-C',
  '--reuse-message',
  '--fixup',
  '--squash',
  '--author',
  '--date',
  '-t',
  '--template',
  '-S',
  '--gpg-sign',
]);

const SHELL_BINARIES = new Set(['sh', 'bash', 'zsh']);

function splitSegments(command) {
  const segments = [];
  let tokens = [];
  let current = '';
  let inSingle = false;
  let inDouble = false;
  let escaped = false;
  let hasToken = false;

  const pushToken = () => {
    if (hasToken) {
      tokens.push(current);
      current = '';
      hasToken = false;
    }
  };

  const pushSegment = () => {
    pushToken();
    if (tokens.length > 0) {
      segments.push(tokens);
      tokens = [];
    }
  };

  for (let i = 0; i < command.length; i += 1) {
    const ch = command[i];
    const next = command[i + 1];

    if (escaped) {
      current += ch;
      hasToken = true;
      escaped = false;
      continue;
    }

    if (ch === '\\' && !inSingle) {
      escaped = true;
      hasToken = true;
      continue;
    }

    if (ch === "'" && !inDouble) {
      inSingle = !inSingle;
      hasToken = true;
      continue;
    }

    if (ch === '"' && !inSingle) {
      inDouble = !inDouble;
      hasToken = true;
      continue;
    }

    if (!inSingle && !inDouble) {
      if (ch === '\n' || ch === ';') {
        pushSegment();
        continue;
      }
      if ((ch === '&' && next === '&') || (ch === '|' && next === '|')) {
        pushSegment();
        i += 1;
        continue;
      }
      if (ch === '|') {
        pushSegment();
        continue;
      }
      if (/\s/.test(ch)) {
        pushToken();
        continue;
      }
    }

    current += ch;
    hasToken = true;
  }

  pushSegment();
  return segments;
}

function isShortFlagContaining(token, flagChar) {
  return (
    token.startsWith('-') && !token.startsWith('--') && token.includes(flagChar)
  );
}

function checkGitSegment(tokens) {
  let i = 0;

  while (i < tokens.length && /^[A-Za-z_][A-Za-z0-9_]*=/.test(tokens[i])) {
    i += 1;
  }

  const bin = tokens[i];
  if (!bin) {
    return null;
  }

  const baseBin = bin.split('/').pop();

  if (SHELL_BINARIES.has(baseBin)) {
    const cIndex = tokens.indexOf('-c', i + 1);
    if (cIndex !== -1 && tokens[cIndex + 1]) {
      return findDangerousReason(tokens[cIndex + 1]);
    }
    return null;
  }

  if (baseBin !== 'git') {
    return null;
  }

  i += 1;
  while (i < tokens.length && tokens[i].startsWith('-')) {
    const opt = tokens[i];
    i += 1;
    if (GIT_OPTIONS_WITH_VALUE.has(opt)) {
      i += 1;
    }
  }

  const subcommand = tokens[i];
  const args = tokens.slice(i + 1);

  if (subcommand === 'push') {
    return 'git push is blocked; push branches manually.';
  }

  if (subcommand === 'reset' && args.includes('--hard')) {
    return 'git reset --hard is blocked to prevent discarding work.';
  }

  if (
    subcommand === 'clean' &&
    args.some((arg) => arg === '--force' || isShortFlagContaining(arg, 'f'))
  ) {
    return 'git clean -f is blocked to prevent deleting untracked files.';
  }

  if (
    subcommand === 'branch' &&
    (args.some((arg) => isShortFlagContaining(arg, 'D')) ||
      (args.some(
        (arg) => arg === '--delete' || isShortFlagContaining(arg, 'd')
      ) &&
        args.some(
          (arg) => arg === '--force' || isShortFlagContaining(arg, 'f')
        )))
  ) {
    return 'git branch -D is blocked to prevent force-deleting branches.';
  }

  if (
    (subcommand === 'checkout' || subcommand === 'restore') &&
    args.includes('.')
  ) {
    return `git ${subcommand} . is blocked to prevent discarding working-tree changes.`;
  }

  if (subcommand === 'commit') {
    for (let j = 0; j < args.length; j += 1) {
      const arg = args[j];
      if (arg === '--') {
        break;
      }
      if (arg === '--no-verify') {
        return 'git commit --no-verify is blocked; git hooks must run.';
      }
      if (COMMIT_OPTIONS_WITH_VALUE.has(arg)) {
        j += 1;
        continue;
      }
      if (isShortFlagContaining(arg, 'n')) {
        return 'git commit -n (--no-verify) is blocked; git hooks must run.';
      }
    }
  }

  return null;
}

function findDangerousReason(command) {
  for (const segment of splitSegments(command)) {
    const reason = checkGitSegment(segment);
    if (reason) {
      return reason;
    }
  }
  return null;
}

function main() {
  let raw = '';
  try {
    raw = fs.readFileSync(0, 'utf8');
  } catch {
    process.exit(0);
  }

  if (!raw.trim()) {
    process.exit(0);
  }

  let payload;
  try {
    payload = JSON.parse(raw);
  } catch {
    process.exit(0);
  }

  const isAntigravity = Boolean(
    payload && typeof payload.toolCall === 'object' && payload.toolCall !== null
  );

  const command = isAntigravity
    ? String(payload.toolCall?.args?.CommandLine ?? '')
    : String(payload?.tool_input?.command ?? '');

  const reason = command ? findDangerousReason(command) : null;

  if (reason) {
    if (isAntigravity) {
      process.stdout.write(`${JSON.stringify({ decision: 'deny', reason })}\n`);
      process.exit(0);
    }
    process.stderr.write(`BLOCKED: ${reason}\n`);
    process.exit(2);
  }

  if (isAntigravity) {
    process.stdout.write('{}\n');
  }
  process.exit(0);
}

main();
