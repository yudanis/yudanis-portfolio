#!/usr/bin/env node
/**
 * Regenerates the resume PDF served by the portfolio from resume/resume.html.
 *
 * Usage: npm run resume:build
 * Optional: CHROME_PATH=/path/to/chrome npm run resume:build
 */
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const scriptDir = dirname(fileURLToPath(import.meta.url));
const projectRoot = resolve(scriptDir, '..');
const inputFile = join(projectRoot, 'resume', 'resume.html');
const outputFile = join(projectRoot, 'public', 'Yudanis_Taqwin_Rohman_Resume.pdf');

const chromeCandidates = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/usr/bin/google-chrome',
  '/usr/bin/google-chrome-stable',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/usr/bin/microsoft-edge',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
].filter(Boolean);

const chromePath = chromeCandidates.find((candidate) => existsSync(candidate));

if (!chromePath) {
  console.error('Could not find Chrome, Chromium, or Edge.');
  console.error('Install one of them or set CHROME_PATH to the browser executable, e.g.:');
  console.error('  CHROME_PATH="/path/to/chrome" npm run resume:build');
  process.exit(1);
}

if (!existsSync(inputFile)) {
  console.error(`Resume source not found: ${inputFile}`);
  process.exit(1);
}

mkdirSync(dirname(outputFile), { recursive: true });

const args = [
  '--headless=new',
  '--disable-gpu',
  '--no-first-run',
  '--no-pdf-header-footer',
  `--user-data-dir=${join(tmpdir(), 'portfolio-resume-build')}`,
  `--print-to-pdf=${outputFile}`,
  pathToFileURL(inputFile).href,
];

const result = spawnSync(chromePath, args, { stdio: 'inherit' });

if (result.error) {
  console.error(result.error.message);
  process.exit(1);
}

if (result.status !== 0) {
  console.error(`Browser exited with code ${result.status}. Resume PDF was not generated.`);
  process.exit(result.status ?? 1);
}

if (!existsSync(outputFile)) {
  console.error('Browser finished but the PDF was not created.');
  process.exit(1);
}

const sizeKb = (statSync(outputFile).size / 1024).toFixed(1);
console.log(`Resume PDF generated: ${outputFile} (${sizeKb} kB)`);
