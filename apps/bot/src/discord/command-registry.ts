import type { SupportedLanguage } from '@one-piece/db';
import uniq from 'lodash/uniq.js';

import { devCommands } from '../domains/_dev/index.js';
import { infoCommands } from '../domains/_info/index.js';
import { crewCommands } from '../domains/crew/index.js';
import { eventCommands } from '../domains/event/index.js';
import { fishingCommands } from '../domains/fishing/index.js';
import { guildCommands } from '../domains/guild/index.js';
import { onboardingCommands } from '../domains/onboarding/index.js';
import { playerCommands } from '../domains/player/index.js';
import { resourceCommands } from '../domains/resource/index.js';
import { shipCommands } from '../domains/ship/commands/index.js';
import { tavernCommands } from '../domains/tavern/index.js';

import { getAllKeywordsOfCommand } from './command-names.js';
import { ValidationError } from './errors.js';
import type { Command } from './types.js';

// Calculé au premier appel plutôt qu'au chargement du module : `_info` (via `help.ts`) importe
// `resolveCommand` depuis ce fichier, qui importe `infoCommands` en retour. Un calcul immédiat au
// chargement percute ce cycle d'imports ESM (`ReferenceError: Cannot access ... before initialization`
// selon l'ordre de chargement) — le calcul paresseux laisse le temps à tous les modules de s'initialiser.
let registry: Map<string, Array<CommandMatch>> | undefined;

/** Résout le mot saisi vers une commande, en privilégiant la langue de la guild. */
export function resolveCommand(rawName: string, language: SupportedLanguage): Command | undefined {
  const matches = getRegistry().get(rawName.toLowerCase());
  if (!matches) return undefined;

  const inGuildLanguage = matches.filter((match) => match.language === language);
  if (inGuildLanguage.length === 1) return inGuildLanguage[0]!.command;

  // Fallback : le mot n'existe pas dans la langue de la guild mais bien dans une autre.
  const candidates = uniq(matches.map((match) => match.command));
  if (candidates.length === 1) return candidates[0];

  throw new ValidationError(buildAmbiguousCommandMessage(rawName, candidates));
}

type CommandMatch = {
  command: Command;
  language: SupportedLanguage;
};

function getRegistry(): Map<string, Array<CommandMatch>> {
  if (registry) return registry;

  const allCommands: Array<Command> = [
    ...playerCommands,
    ...infoCommands,
    ...devCommands,
    ...shipCommands,
    ...resourceCommands,
    ...fishingCommands,
    ...crewCommands,
    ...guildCommands,
    ...eventCommands,
    ...onboardingCommands,
    ...tavernCommands,
  ];

  registry = buildRegistry(allCommands);
  return registry;
}

function buildRegistry(commands: Array<Command>): Map<string, Array<CommandMatch>> {
  const registry = new Map<string, Array<CommandMatch>>();

  for (const command of commands) {
    for (const keyword of getAllKeywordsOfCommand(command)) {
      const key = keyword.value.toLowerCase();
      const matches = registry.get(key) ?? [];

      const collision = matches.find((match) => match.language === keyword.language);
      if (collision && collision.command !== command)
        throw new Error(`Doublon dans le registre : "${key}" pour la langue "${keyword.language}"`);
      if (collision) continue;

      matches.push({ command, language: keyword.language });
      registry.set(key, matches);
    }
  }

  return registry;
}

function buildAmbiguousCommandMessage(rawName: string, commands: Array<Command>): string {
  const list = commands.map((command) => `- ${uniq(Object.values(command.names)).join(' / ')}`).join('\n');
  return [`La commande \`${rawName}\` est ambiguë. Commandes possibles :`, list].join('\n');
}
