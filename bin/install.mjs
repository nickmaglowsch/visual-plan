#!/usr/bin/env node
// Copies the skill into an agent's skills directory. No deps, no build.
import { cpSync, existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const src = fileURLToPath(new URL('../skills/visual-plan', import.meta.url));
const argv = process.argv.slice(2);

if (argv.includes('-h') || argv.includes('--help')) {
  console.log(`visual-plan — install the skill

  npx github:nickmaglowsch/visual-plan            → ./.claude/skills/visual-plan
  npx github:nickmaglowsch/visual-plan --global   → ~/.claude/skills/visual-plan
  npx github:nickmaglowsch/visual-plan --dir <p>  → <p>/visual-plan

The skill is a SKILL.md plus a template.html. Any agent that reads markdown
skill files can use it — point --dir at wherever that agent keeps them.`);
  process.exit(0);
}

const dirFlag = argv.indexOf('--dir');
const base = dirFlag !== -1 ? argv[dirFlag + 1]
  : argv.includes('--global') || argv.includes('-g') ? join(homedir(), '.claude', 'skills')
  : join(process.cwd(), '.claude', 'skills');

if (dirFlag !== -1 && !base) {
  console.error('--dir needs a path');
  process.exit(1);
}

const dest = resolve(base, 'visual-plan');
const existed = existsSync(dest);
cpSync(src, dest, { recursive: true });

console.log(`${existed ? 'Updated' : 'Installed'} visual-plan → ${dest}`);
console.log('Restart your agent, then ask it to "make a visual plan" (Claude Code: /visual-plan).');
