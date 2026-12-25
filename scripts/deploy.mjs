// Builds the app and publishes the dist/ folder to the gh-pages branch.
// Usage: npm run deploy
import { execSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');

execSync('npm run build', { cwd: root, stdio: 'inherit' });

if (!existsSync(dist)) {
  throw new Error('Build output not found in dist/.');
}

const remote = execSync('git remote get-url origin', { cwd: root }).toString().trim();
const work = mkdtempSync(path.join(tmpdir(), 'global-clock-pages-'));

try {
  cpSync(dist, work, { recursive: true });
  // Prevent GitHub Pages from running Jekyll on the static files.
  writeFileSync(path.join(work, '.nojekyll'), '');

  const run = (command) => execSync(command, { cwd: work, stdio: 'inherit' });
  run('git init -b gh-pages');
  run('git add -A');
  run('git commit -m "Deploy global-clock"');
  run(`git remote add origin "${remote}"`);
  run('git push --force origin gh-pages');

  console.log('\nDeployed to the gh-pages branch.');
} finally {
  rmSync(work, { recursive: true, force: true });
}
