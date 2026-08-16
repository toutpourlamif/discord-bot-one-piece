import type { Command } from '../../../discord/types.js';

import { helpCommand } from './help.js';
import { infoCommand } from './info.js';
export const infoCommands: Array<Command> = [infoCommand, helpCommand].map((cmd) => ({
  ...cmd,
  requiresSynchronization: false,
}));
