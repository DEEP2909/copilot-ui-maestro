// participant.ts — UI Maestro Copilot Chat Participant

import * as vscode from 'vscode';
import {
  CREATE_PROMPT,
  REVIEW_PROMPT,
  UPGRADE_PROMPT,
  TOKENS_PROMPT,
  MOTION_PROMPT,
  detectFramework,
  getStyleLabel
} from './prompts';
import {
  getActiveEditorContent,
  getUserConfig,
  streamWithProgress,
  sectionHeader,
  languageLabel,
  truncateCode,
  isFrontendFile
} from './utils';

const PARTICIPANT_ID = 'ui-maestro.designer';

// ─── Intent Router ──────────────────────────────────────────────────────────

async function handleCreate(
  request: vscode.ChatRequest,
  stream: vscode.ChatResponseStream,
  model: vscode.LanguageModelChat,
  token: vscode.CancellationToken
) {
  const config = getUserConfig();
  const style = getStyleLabel(config.style);
  const userPrompt = request.prompt.trim() || 'A premium SaaS landing page hero section';

  stream.markdown(`### 🎨 Creating Premium Component\n`);
  stream.markdown(`**Style:** ${style}  \n**Framework:** ${config.framework}\n\n`);
  stream.markdown(`*Designing with intention...*\n\n`);

  const messages = [
    vscode.LanguageModelChatMessage.User(
      CREATE_PROMPT(userPrompt, style, config.framework)
    )
  ];

  await streamWithProgress(stream, model, messages, token);

  stream.markdown(`\n\n---\n> 💡 **Tip:** Run \`@maestro /upgrade\` on this code after pasting it to apply further polish.\n`);
  stream.button({
    command: 'uiMaestro.copyLastOutput',
    title: '$(copy) Copy to Clipboard'
  });
}

async function handleReview(
  request: vscode.ChatRequest,
  stream: vscode.ChatResponseStream,
  model: vscode.LanguageModelChat,
  token: vscode.CancellationToken
) {
  const editor = getActiveEditorContent();

  if (!editor) {
    stream.markdown(`⚠️ **No active file found.**\n\nOpen a frontend file in your editor and try again, or paste code directly:\n\`\`\`\n@maestro /review [paste your code here]\n\`\`\``);
    return;
  }

  if (!isFrontendFile(editor.language)) {
    stream.markdown(`⚠️ **${languageLabel(editor.language)}** doesn't look like a frontend file.\n\nUI Maestro works best with TSX, JSX, HTML, CSS, Vue, or Svelte files.`);
    return;
  }

  const config = getUserConfig();
  const code = truncateCode(editor.code);
  const inlineCode = request.prompt.trim();
  const codeToReview = inlineCode || code;
  const framework = detectFramework(codeToReview) || config.framework;

  stream.markdown(`### 🔬 UI/UX Audit — \`${editor.fileName.split('/').pop()}\`\n`);
  stream.markdown(`**Detected framework:** ${languageLabel(editor.language)} · ${framework}\n\n`);
  stream.markdown(`*Analysing visual hierarchy, motion, typography, and colour...*\n\n`);

  const messages = [
    vscode.LanguageModelChatMessage.User(
      REVIEW_PROMPT(codeToReview, framework)
    )
  ];

  await streamWithProgress(stream, model, messages, token);

  stream.markdown(`\n\n---\n> 🚀 Ready to fix these issues? Run \`@maestro /upgrade\` to get a fully rewritten version.\n`);
}

async function handleUpgrade(
  request: vscode.ChatRequest,
  stream: vscode.ChatResponseStream,
  model: vscode.LanguageModelChat,
  token: vscode.CancellationToken
) {
  const editor = getActiveEditorContent();
  const inlineCode = request.prompt.trim();

  if (!editor && !inlineCode) {
    stream.markdown(`⚠️ **Nothing to upgrade.**\n\nOpen a frontend file, select some code, or paste it directly:\n\`\`\`\n@maestro /upgrade [paste your code here]\n\`\`\``);
    return;
  }

  const config = getUserConfig();
  const code = truncateCode(inlineCode || editor!.code);
  const style = getStyleLabel(config.style);
  const framework = detectFramework(code) || config.framework;

  stream.markdown(`### ⚡ Upgrading to $100k Quality\n`);
  stream.markdown(`**Style:** ${style}  \n**Framework:** ${framework}\n\n`);
  stream.markdown(`*Rebuilding with premium typography, curated colour, motion design, and micro-interactions...*\n\n`);

  const messages = [
    vscode.LanguageModelChatMessage.User(
      UPGRADE_PROMPT(code, style, framework)
    )
  ];

  await streamWithProgress(stream, model, messages, token);

  stream.markdown(`\n\n---\n> ✨ Want to add motion on top? Run \`@maestro /motion\` for scroll reveals, cursor effects, and entrance animations.\n`);
}

async function handleTokens(
  request: vscode.ChatRequest,
  stream: vscode.ChatResponseStream,
  model: vscode.LanguageModelChat,
  token: vscode.CancellationToken
) {
  const config = getUserConfig();
  const style = getStyleLabel(config.style);
  const context = request.prompt.trim();

  stream.markdown(`### 🎨 Generating Design Token System\n`);
  stream.markdown(`**Style:** ${style}\n\n`);
  stream.markdown(`*Building your colour scales, typography system, spacing, motion tokens, and shadows...*\n\n`);

  const messages = [
    vscode.LanguageModelChatMessage.User(
      TOKENS_PROMPT(context, style)
    )
  ];

  await streamWithProgress(stream, model, messages, token);

  stream.markdown(`\n\n---\n> 💡 Save this as \`tokens.css\` in your project root and import it in your \`index.html\` or root layout.\n`);
}

async function handleMotion(
  request: vscode.ChatRequest,
  stream: vscode.ChatResponseStream,
  model: vscode.LanguageModelChat,
  token: vscode.CancellationToken
) {
  const editor = getActiveEditorContent();
  const inlineCode = request.prompt.trim();

  if (!editor && !inlineCode) {
    stream.markdown(`⚠️ **Nothing to animate.**\n\nOpen a frontend file or paste code:\n\`\`\`\n@maestro /motion [paste your code here]\n\`\`\``);
    return;
  }

  const config = getUserConfig();
  const code = truncateCode(inlineCode || editor!.code);
  const framework = detectFramework(code) || config.framework;

  stream.markdown(`### 🌊 Adding Premium Motion Design\n`);
  stream.markdown(`*Layering scroll reveals, entrance animations, hover states, custom cursor, and scroll progress...*\n\n`);

  const messages = [
    vscode.LanguageModelChatMessage.User(
      MOTION_PROMPT(code, framework)
    )
  ];

  await streamWithProgress(stream, model, messages, token);

  stream.markdown(`\n\n---\n> ♿ All animations respect \`prefers-reduced-motion\` — accessible by default.\n`);
}

async function handleDefault(
  request: vscode.ChatRequest,
  stream: vscode.ChatResponseStream,
  model: vscode.LanguageModelChat,
  token: vscode.CancellationToken
) {
  // Smart routing: if the prompt looks like a review or if there's active code, review it
  const editor = getActiveEditorContent();
  const prompt = request.prompt.toLowerCase();

  const isReviewIntent = prompt.includes('review') || prompt.includes('audit') || prompt.includes('critique') || prompt.includes('what\'s wrong') || prompt.includes('improve');
  const isCreateIntent = prompt.includes('create') || prompt.includes('build') || prompt.includes('make') || prompt.includes('generate') || prompt.includes('design');
  const isUpgradeIntent = prompt.includes('upgrade') || prompt.includes('better') || prompt.includes('premium') || prompt.includes('polish') || prompt.includes('fix');
  const isMotionIntent = prompt.includes('anim') || prompt.includes('motion') || prompt.includes('scroll') || prompt.includes('cursor');

  if (isMotionIntent) {
    return handleMotion(request, stream, model, token);
  }
  if (isUpgradeIntent && editor) {
    return handleUpgrade(request, stream, model, token);
  }
  if (isReviewIntent || (editor && isFrontendFile(editor.language) && !isCreateIntent)) {
    return handleReview(request, stream, model, token);
  }
  if (isCreateIntent) {
    return handleCreate(request, stream, model, token);
  }

  // Fallback: show help
  stream.markdown(`## 👋 UI Maestro — Premium Frontend AI\n\n`);
  stream.markdown(`I transform ordinary code into $100k SaaS interfaces.\n\nHere's what I can do:\n\n`);
  stream.markdown(`| Command | What it does |\n|---|---|\n`);
  stream.markdown(`| \`@maestro /create [description]\` | Generate a premium animated component from scratch |\n`);
  stream.markdown(`| \`@maestro /review\` | Deep UI/UX audit of your open file |\n`);
  stream.markdown(`| \`@maestro /upgrade\` | Rewrite your open file to $100k quality |\n`);
  stream.markdown(`| \`@maestro /motion\` | Add scroll, cursor, and entrance animations |\n`);
  stream.markdown(`| \`@maestro /tokens [context]\` | Generate a full design token system |\n\n`);
  stream.markdown(`**Current style:** \`${getUserConfig().style}\` — change in Settings → UI Maestro\n\n`);
  stream.markdown(`**Quick start:** Open any component file and type \`@maestro /review\` to see your first audit.\n`);
}

// ─── Participant Registration ─────────────────────────────────────────────

export function registerParticipant(context: vscode.ExtensionContext) {
  const participant = vscode.chat.createChatParticipant(PARTICIPANT_ID, async (request, _ctx, stream, token) => {
    // Select the best available model
    const models = await vscode.lm.selectChatModels({
      vendor: 'copilot',
      family: 'gpt-4o'
    });

    if (!models || models.length === 0) {
      stream.markdown(`⚠️ **No Copilot model available.**\n\nMake sure GitHub Copilot is active and you're signed in.`);
      return;
    }

    const model = models[0];

    try {
      switch (request.command) {
        case 'create':  return await handleCreate(request, stream, model, token);
        case 'review':  return await handleReview(request, stream, model, token);
        case 'upgrade': return await handleUpgrade(request, stream, model, token);
        case 'tokens':  return await handleTokens(request, stream, model, token);
        case 'motion':  return await handleMotion(request, stream, model, token);
        default:        return await handleDefault(request, stream, model, token);
      }
    } catch (err: unknown) {
      if (err instanceof vscode.LanguageModelError) {
        stream.markdown(`\n\n⚠️ **Model error:** ${err.message}\n\n*Try again or check your Copilot subscription.*`);
      } else {
        throw err;
      }
    }
  });

  participant.iconPath = vscode.Uri.joinPath(context.extensionUri, 'icon.png');
  context.subscriptions.push(participant);
}
