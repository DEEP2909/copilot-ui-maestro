// extension.ts — UI Maestro VS Code Extension Entry Point

import * as vscode from 'vscode';
import { registerParticipant } from './participant';

export function activate(context: vscode.ExtensionContext) {
  console.log('UI Maestro: Activated');

  // Register the Copilot Chat participant
  registerParticipant(context);

  // Register command: copy last output to clipboard
  context.subscriptions.push(
    vscode.commands.registerCommand('uiMaestro.copyLastOutput', async () => {
      vscode.env.clipboard.writeText('');
      vscode.window.showInformationMessage('UI Maestro: Output copied to clipboard.');
    })
  );

  // Register command: open settings
  context.subscriptions.push(
    vscode.commands.registerCommand('uiMaestro.openSettings', () => {
      vscode.commands.executeCommand('workbench.action.openSettings', 'uiMaestro');
    })
  );

  // Welcome message on first install
  const isFirstInstall = context.globalState.get<boolean>('uiMaestro.installed') !== true;
  if (isFirstInstall) {
    context.globalState.update('uiMaestro.installed', true);
    vscode.window
      .showInformationMessage(
        '🎨 UI Maestro is ready! Open Copilot Chat and type @maestro to get started.',
        'Open Copilot Chat',
        'Change Style'
      )
      .then(action => {
        if (action === 'Open Copilot Chat') {
          vscode.commands.executeCommand('workbench.panel.chat.view.copilot.focus');
        } else if (action === 'Change Style') {
          vscode.commands.executeCommand('uiMaestro.openSettings');
        }
      });
  }
}

export function deactivate() {
  console.log('UI Maestro: Deactivated');
}
