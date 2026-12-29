import { existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const serverDir = path.join(rootDir, 'server');
const apkPath = path.join(rootDir, 'release', 'meme-fight-android.apk');

const ITCH_TARGET = 'mintri2002/meme-fight-dojo-of-rizz';
const CF_PROJECT = 'meme-fight';

const args = new Set(process.argv.slice(2));
const deployServer = args.has('--server');
const pushApk = args.has('--apk');
const skipTests = args.has('--skip-tests');

const isWin = process.platform === 'win32';

function run(cmd, cmdArgs, opts = {}) {
  const label = [cmd, ...cmdArgs].join(' ');
  console.log(`\n==> ${label}`);
  const res = spawnSync(cmd, cmdArgs, {
    cwd: opts.cwd || rootDir,
    stdio: 'inherit',
    shell: opts.shell ?? isWin,
  });
  if (res.error) {
    console.error(`Failed to execute ${cmd}:`, res.error.message);
    process.exit(1);
  }
  if (res.status !== 0) {
    console.error(`Command failed with exit code ${res.status}: ${label}`);
    process.exit(res.status ?? 1);
  }
}

function resolveButler() {
  const check = spawnSync('butler', ['-V'], {
    stdio: 'ignore',
    shell: isWin,
  });
  if (check.status === 0) return 'butler';

  if (isWin) {
    const fallback = path.join(
      process.env.LOCALAPPDATA || '',
      'Programs',
      'butler',
      'butler.exe'
    );
    if (existsSync(fallback)) return fallback;
  }

  console.error(
    'butler CLI not found on PATH. Install butler or run `butler login` first.'
  );
  process.exit(1);
}

run('npm', ['run', 'typecheck']);

if (!skipTests) {
  run('npm', ['run', 'test:sim']);
}

run('npm', ['run', 'pack:itch']);

run('npx', ['wrangler', 'pages', 'deploy', 'dist', '--project-name', CF_PROJECT, '--branch', 'main']);

if (deployServer) {
  run('npx', ['wrangler', 'deploy'], { cwd: serverDir });
}

const butlerBin = resolveButler();
run(
  butlerBin,
  ['push', 'dist', `${ITCH_TARGET}:html5`, '--ignore', '_headers'],
  { shell: false }
);

if (pushApk && existsSync(apkPath)) {
  run(butlerBin, ['push', apkPath, `${ITCH_TARGET}:android`], { shell: false });
} else if (pushApk) {
  console.log(`\nSkipping itch.io Android APK push: missing ${apkPath}`);
}

console.log('\n=== Deploy Complete ===');
console.log('Cloudflare Pages:  https://meme-fight.pages.dev');
console.log(`itch.io:           https://mintri2002.itch.io/meme-fight-dojo-of-rizz`);
console.log('GitHub Pages:      https://mintri2002.github.io/meme-fight/');
console.log('GitHub Releases:   https://github.com/mintri2002/meme-fight/releases/latest');
