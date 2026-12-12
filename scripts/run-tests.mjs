import { readdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const root = fileURLToPath(new URL('..', import.meta.url));
const testFilePattern = /\.test\.(ts|tsx)$/;

function findTests(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return findTests(path);
    return testFilePattern.test(entry.name) ? [path] : [];
  });
}

const testFiles = findTests(join(root, 'src')).sort();

if (testFiles.length === 0) {
  console.error('No test files found under src/.');
  process.exit(1);
}

console.log(`Running ${testFiles.length} test files.`);
const result = spawnSync(
  process.execPath,
  ['--import', 'tsx', '--test', ...testFiles.map((file) => relative(root, file))],
  { cwd: root, stdio: 'inherit' },
);

process.exit(result.status ?? 1);
