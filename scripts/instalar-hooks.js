import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

try {
  execFileSync('git', ['config', 'core.hooksPath', '.githooks'], { stdio: 'inherit' });
  const hookPath = path.resolve('.githooks', 'pre-commit');
  if (fs.existsSync(hookPath) && process.platform !== 'win32') {
    fs.chmodSync(hookPath, 0o755);
  }
  console.log('Hook de pre-commit ativado em .githooks/pre-commit.');
} catch (erro) {
  console.error('Não foi possível configurar o hook Git. Confira se esta pasta é um repositório Git (git init / git clone).');
  process.exit(1);
}
