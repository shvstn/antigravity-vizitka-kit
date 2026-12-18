import path from 'node:path';
import { REPO_ROOT, parseBrief } from './brief-parser.mjs';

function readStdin() {
  return new Promise((resolve) => {
    let data = '';
    process.stdin.setEncoding('utf8');
    process.stdin.on('data', (chunk) => {
      data += chunk;
    });
    process.stdin.on('end', () => resolve(data));
    process.stdin.on('error', () => resolve(''));
  });
}

function extractTargetPath(payload) {
  // Формат Antigravity: payload.toolCall.args.
  // Формат ZCode (PreToolUse): payload.tool_input с ключом file_path/path.
  const args =
    payload?.toolCall?.args ?? payload?.tool_input ?? payload?.toolInput ?? {};
  return (
    args.Path ||
    args.TargetFile ||
    args.path ||
    args.file_path ||
    args.filePath ||
    ''
  );
}

function isProtectedCodePath(rawTarget) {
  if (!rawTarget || typeof rawTarget !== 'string') return false;
  const resolved = path.isAbsolute(rawTarget)
    ? path.resolve(rawTarget)
    : path.resolve(REPO_ROOT, rawTarget);
  const relative = path.relative(REPO_ROOT, resolved).replace(/\\/g, '/');

  if (relative.startsWith('..')) return false;
  return (
    relative === 'index.html' ||
    relative.startsWith('src/') ||
    relative.startsWith('public/')
  );
}

async function main() {
  const rawInput = await readStdin();
  let payload = {};
  try {
    payload = rawInput ? JSON.parse(rawInput) : {};
  } catch {
    // Неразборный ввод: пропускаем (разрешаем) правку.
    process.exit(0);
  }

  const target = extractTargetPath(payload);
  if (!isProtectedCodePath(target)) {
    process.exit(0);
  }

  const brief = parseBrief();
  if (brief.isReady) {
    process.exit(0);
  }

  // Контракт ZCode: код выхода 2 = deny для PreToolUse,
  // текст из stderr передаётся агенту как причина отказа.
  const reason = [
    `Интервью-гейт заблокировал правку "${target}".`,
    `Сейчас в brief/BRIEF.md статус "${brief.status}" и заполнено ${brief.answeredCount}/${brief.requiredCount} обязательных вопросов.`,
    'Сначала проведи интервью по .agents/skills/site-brief-interview/SKILL.md (минимум 20 вопросов по 4-5 штук за раунд),',
    'обязательно запроси реальную фотографию владельца (Q10) и сценарий простых анимаций HyperFrames (Q21),',
    'получи подтверждение пользователя и переведи brief/BRIEF.md в status: approved.',
  ].join(' ');

  process.stderr.write(reason);
  process.exit(2);
}

// Сбой скрипта не должен блокировать работу агента: в этом случае правка разрешается (fail-open).
main().catch(() => process.exit(0));
