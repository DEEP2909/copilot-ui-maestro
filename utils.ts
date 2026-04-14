// utils.ts — Helper utilities for UI Maestro

import * as vscode from 'vscode';

/** Get the content of the currently active editor */
export function getActiveEditorContent(): { code: string; fileName: string; language: string } | null {
  const editor = vscode.window.activeTextEditor;
  if (!editor) return null;

  const selection = editor.selection;
  const code = selection.isEmpty
    ? editor.document.getText()
    : editor.document.getText(selection);

  return {
    code,
    fileName: editor.document.fileName,
    language: editor.document.languageId
  };
}

/** Get user config preferences */
export function getUserConfig() {
  const config = vscode.workspace.getConfiguration('uiMaestro');
  return {
    style: config.get<string>('style', 'dark-luxury'),
    framework: config.get<string>('framework', 'react-tailwind'),
    verboseReview: config.get<boolean>('verboseReview', true)
  };
}

/** Stream a markdown response with a spinner prefix */
export async function streamWithProgress(
  stream: vscode.ChatResponseStream,
  model: vscode.LanguageModelChat,
  messages: vscode.LanguageModelChatMessage[],
  token: vscode.CancellationToken
) {
  const response = await model.sendRequest(messages, {}, token);
  for await (const chunk of response.text) {
    stream.markdown(chunk);
  }
}

/** Format a score badge in markdown */
export function scoreBadge(score: number): string {
  if (score >= 9) return `🟢 **${score}/10**`;
  if (score >= 7) return `🟡 **${score}/10**`;
  if (score >= 5) return `🟠 **${score}/10**`;
  return `🔴 **${score}/10**`;
}

/** Render a section header in the chat stream */
export function sectionHeader(stream: vscode.ChatResponseStream, title: string) {
  stream.markdown(`\n---\n## ${title}\n`);
}

/** Map language IDs to display labels */
export function languageLabel(langId: string): string {
  const map: Record<string, string> = {
    typescriptreact: 'TSX / React',
    javascriptreact: 'JSX / React',
    typescript: 'TypeScript',
    javascript: 'JavaScript',
    html: 'HTML',
    css: 'CSS',
    vue: 'Vue',
    svelte: 'Svelte'
  };
  return map[langId] || langId;
}

/** Truncate large code blocks to avoid context overflow */
export function truncateCode(code: string, maxChars = 12000): string {
  if (code.length <= maxChars) return code;
  const half = Math.floor(maxChars / 2);
  return (
    code.slice(0, half) +
    `\n\n/* ... ${code.length - maxChars} characters truncated for context ... */\n\n` +
    code.slice(-half)
  );
}

/** Check if the active file is a frontend file */
export function isFrontendFile(langId: string): boolean {
  return ['typescriptreact', 'javascriptreact', 'html', 'css', 'vue', 'svelte', 'typescript', 'javascript'].includes(langId);
}
