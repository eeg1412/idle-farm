// Builds with cloud saving on and publishes to the separate Pages test project (docs/cloudflare.md#测试项目).
import { execSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const project = 'idle-farm-cloud-test';
const root = fileURLToPath(new URL('..', import.meta.url));

// Wrangler prefers a config file over the bindings and variables set in the dashboard.
const config = ['wrangler.jsonc', 'wrangler.json', 'wrangler.toml'].find((name) => existsSync(`${root}${name}`));
if (config) {
  console.error(`已停止：根目录有 ${config}，会覆盖控制台里的绑定和变量。请先移走或改名。`);
  process.exit(1);
}

const run = (command, env) => execSync(command, { cwd: root, stdio: 'inherit', env: { ...process.env, ...env } });
try {
  run('npm run build', { VITE_CLOUD_SAVE: '1' });
  run(`npx wrangler pages deploy ./dist --project-name ${project} --branch main --commit-dirty=true`);
} catch (error) {
  // The command has already printed its own error.
  process.exit(error.status || 1);
}
