import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const PADROES_SEGREDO = [
  { nome: 'Chave Anthropic (sk-ant-)', regex: /sk-ant-[a-zA-Z0-9_-]{12,}/ },
  { nome: 'Chave Google/Gemini (AIza)', regex: /AIza[0-9A-Za-z_-]{20,}/ },
  { nome: 'Token GitHub (ghp_)', regex: /ghp_[0-9A-Za-z]{20,}/ },
  { nome: 'Chave Privada PEM', regex: /-----BEGIN [A-Z ]*PRIVATE KEY-----/ },
  { nome: 'Credencial fixa (SENHA/API_KEY/SECRET)', regex: /\b(SENHA|PASSWORD|API_KEY|SECRET_KEY)\s*=\s*["']?[^\s"']{3,}/i }
];

export function ehArquivoSensivel(caminhoArquivo) {
  const base = path.basename(String(caminhoArquivo || '')).toLowerCase();
  return base === '.env' || (base.startsWith('.env.') && !base.endsWith('.example'));
}

export function inspecionarTexto(texto, caminhoArquivo = '') {
  if (caminhoArquivo && ehArquivoSensivel(caminhoArquivo)) {
    return {
      bloqueado: true,
      motivo: `arquivo sensível no commit ou gravação: ${path.basename(caminhoArquivo)}`
    };
  }

  const conteudo = String(texto || '');
  for (const padrao of PADROES_SEGREDO) {
    if (padrao.regex.test(conteudo)) {
      return {
        bloqueado: true,
        motivo: `possível segredo detectado (${padrao.nome}). Use variável de ambiente (process.env) em vez de gravar no código.`
      };
    }
  }

  return { bloqueado: false, motivo: '' };
}

export function avaliarPayloadHook(payload) {
  const args = payload?.toolCall?.args || {};
  const caminho = args.Path || args.path || args.file_path || '';
  const textos = [
    args.Content,
    args.content,
    args.Replacement,
    args.replacement,
    args.new_string,
    args.CommandLine
  ].filter(Boolean);

  if (ehArquivoSensivel(caminho)) {
    return {
      decision: 'deny',
      reason: `Bloqueado pelo hook de segurança: arquivo sensível (${path.basename(caminho)}).`
    };
  }

  for (const trecho of textos) {
    const resultado = inspecionarTexto(trecho, caminho);
    if (resultado.bloqueado) {
      return {
        decision: 'deny',
        reason: `Bloqueado pelo hook de segurança: ${resultado.motivo}`
      };
    }
  }

  return { decision: 'allow' };
}

function executarModoGit() {
  const saida = execFileSync('git', ['diff', '--cached', '--name-only', '--diff-filter=ACM'], {
    encoding: 'utf8'
  });

  const arquivos = saida
    .split(/\r?\n/)
    .map((linha) => linha.trim())
    .filter(Boolean);

  for (const arquivo of arquivos) {
    if (ehArquivoSensivel(arquivo)) {
      console.error(`BLOQUEADO: arquivo sensível no commit: ${arquivo}`);
      process.exit(1);
    }

    let conteudo = '';
    try {
      conteudo = execFileSync('git', ['show', `:${arquivo}`], { encoding: 'utf8' });
    } catch {
      if (fs.existsSync(arquivo)) {
        conteudo = fs.readFileSync(arquivo, 'utf8');
      }
    }

    const resultado = inspecionarTexto(conteudo, arquivo);
    if (resultado.bloqueado) {
      console.error(`BLOQUEADO em ${arquivo}: ${resultado.motivo}`);
      process.exit(1);
    }
  }

  process.exit(0);
}

function executarModoHookStdin() {
  const entrada = fs.readFileSync(0, 'utf8').trim();
  if (!entrada) {
    process.stdout.write(JSON.stringify({ decision: 'allow' }));
    return;
  }

  try {
    const payload = JSON.parse(entrada);
    const resposta = avaliarPayloadHook(payload);
    process.stdout.write(JSON.stringify(resposta));
  } catch (erro) {
    console.error(`Aviso no hook bloqueia-segredo: ${erro.message}`);
    process.stdout.write(JSON.stringify({ decision: 'allow' }));
  }
}

const ehExecucaoDireta =
  process.argv[1] &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (ehExecucaoDireta) {
  if (process.argv.includes('--git')) {
    executarModoGit();
  } else {
    executarModoHookStdin();
  }
}
