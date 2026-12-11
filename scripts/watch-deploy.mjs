import { watch } from 'node:fs';
import { spawn } from 'node:child_process';
import path from 'node:path';
import process from 'node:process';

const ROOT = process.cwd();
const WATCH_TARGETS = ['src', 'public', 'index.html'];
const DEBOUNCE_MS = 4000;
const IS_WIN = process.platform === 'win32';
const NPM_BIN = IS_WIN ? 'npm.cmd' : 'npm';
const VERCEL_BIN = IS_WIN ? 'vercel.cmd' : 'vercel';

const useGitPushOnly = process.argv.includes('--git-only');
const skipGitSync = process.argv.includes('--no-git');

let debounceTimer = null;
let isRunning = false;
let hasPendingChanges = false;
const changedFiles = new Set();

function timestamp() {
  return new Date().toLocaleTimeString('vi-VN', { hour12: false });
}

function runProcess(command, args) {
  return new Promise((resolve) => {
    const child = spawn(command, args, {
      cwd: ROOT,
      stdio: 'inherit',
      shell: IS_WIN,
    });
    child.on('close', (code) => resolve(code ?? 1));
    child.on('error', () => resolve(1));
  });
}

async function runGitAutoPush(summary) {
  await runProcess('git', ['add', '-A']);
  const commitCode = await runProcess('git', ['commit', '-m', summary]);
  if (commitCode === 0) {
    const pushCode = await runProcess('git', ['push', 'origin', 'main']);
    return pushCode === 0;
  }
  return true;
}

async function triggerBuildAndDeploy() {
  if (isRunning) {
    hasPendingChanges = true;
    return;
  }

  isRunning = true;
  const files = Array.from(changedFiles);
  changedFiles.clear();

  console.log(`\n[${timestamp()}] Phat hien thay doi: ${files.join(', ')}`);
  console.log(`[${timestamp()}] Dang kiem tra TypeScript & build thu (npm run build)...`);

  const buildCode = await runProcess(NPM_BIN, ['run', 'build']);
  if (buildCode !== 0) {
    console.error(
      `\n[${timestamp()}] Build LOI! Da tam dung deploy de bao ve trang web chinh thuc. Hay sua loi va luu lai (Ctrl+S).`
    );
    isRunning = false;
    if (hasPendingChanges) {
      hasPendingChanges = false;
      scheduleDeploy();
    }
    return;
  }

  const commitMsg = `chore: auto-update (${files.slice(0, 3).join(', ')})`;

  if (useGitPushOnly) {
    console.log(`\n[${timestamp()}] Build OK! Dang push len GitHub (Vercel se tu dong deploy)...`);
    const ok = await runGitAutoPush(commitMsg);
    if (ok) {
      console.log(
        `\n[${timestamp()}] Da push len GitHub thanh cong! Vercel dang tu dong cap nhat: https://chu-minh-portfolio.vercel.app`
      );
    } else {
      console.error(`\n[${timestamp()}] Push GitHub gap loi. Hay kiem tra ket noi Git.`);
    }
  } else {
    console.log(`\n[${timestamp()}] Build OK! Dang deploy len Vercel Production...`);
    const deployCode = await runProcess(VERCEL_BIN, ['deploy', '--prod', '--yes']);
    if (deployCode === 0) {
      console.log(
        `\n[${timestamp()}] Cap nhat thanh cong: https://chu-minh-portfolio.vercel.app`
      );
      if (!skipGitSync) {
        console.log(`[${timestamp()}] Dang dong bo code len GitHub (chuminh2005/chuminh)...`);
        await runGitAutoPush(commitMsg);
      }
    } else {
      console.error(`\n[${timestamp()}] Deploy Vercel that bai (exit code ${deployCode}).`);
    }
  }

  isRunning = false;
  if (hasPendingChanges) {
    hasPendingChanges = false;
    scheduleDeploy();
  }
}

function scheduleDeploy() {
  if (debounceTimer) clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    debounceTimer = null;
    void triggerBuildAndDeploy();
  }, DEBOUNCE_MS);
}

console.log('==============================================================');
console.log('  CHU MINH PORTFOLIO — AUTO-DEPLOY WATCHER');
console.log(
  `  Che do: ${
    useGitPushOnly
      ? 'Git Push -> Vercel Git Integration'
      : skipGitSync
      ? 'Build -> Vercel Production (khong push Git)'
      : 'Build -> Vercel Production + Dong bo GitHub'
  }`
);
console.log('  Trang web: https://chu-minh-portfolio.vercel.app');
console.log('  Nhan Ctrl+S khi sua file trong src/, public/ hoac index.html');
console.log('  Nhan Ctrl+C de dung theo doi.');
console.log('==============================================================\n');

for (const target of WATCH_TARGETS) {
  const fullPath = path.join(ROOT, target);
  try {
    watch(fullPath, { recursive: true }, (_eventType, filename) => {
      const rel = filename ? `${target}/${filename}` : target;
      if (
        rel.includes('node_modules') ||
        rel.includes('.git') ||
        rel.includes('dist') ||
        rel.includes('.vercel')
      ) {
        return;
      }
      changedFiles.add(rel.replace(/\\/g, '/'));
      console.log(`[${timestamp()}] Da luu: ${rel} (cho ${DEBOUNCE_MS / 1000}s truoc khi deploy...)`);
      scheduleDeploy();
    });
  } catch (err) {
    console.warn(`[${timestamp()}] Khong the theo doi ${target}:`, err.message);
  }
}
