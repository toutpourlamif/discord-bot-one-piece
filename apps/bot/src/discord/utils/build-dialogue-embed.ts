import type { EmbedBuilder } from 'discord.js';

import { buildAssetUrl } from '../../shared/build-asset-url.js';
import type { EmbedVariant } from '../branding.js';

import { buildOpEmbed } from './build-op-embed.js';

export type DialogueSpeaker = {
  name: string;
  /** Dossier de l'asset du perso, on y trouve à l'intérieur les `dialogue-${emotion}.webp`. */
  path: string;
};

type DialogueEmotion = 'default' | 'happy' | 'crying' | 'scared' | 'laughing' | 'thinking' | 'angry';

type BuildDialogueEmbedOptions = {
  emotion?: DialogueEmotion;
  variant?: EmbedVariant;
  verb?: DialogueVerb;
  /** Permet d'overwrite les verbes prédéfinis */
  customVerb?: string;
  /** Affiche "???" à la place du nom — pour un perso pas encore identifié par le joueur. */
  hideName?: boolean;
};

export function buildDialogueEmbed(speaker: DialogueSpeaker, text: string, options: BuildDialogueEmbedOptions = {}): EmbedBuilder {
  const emotion = options.emotion ?? 'default';
  const imageUrl = buildAssetUrl(`${speaker.path}/dialogue-${emotion}.webp`);
  const iconURL = buildAssetUrl(`${speaker.path}/dialogue-default.webp`);
  const verb = options.customVerb ?? DIALOGUE_VERBS[options.verb ?? 'say'];
  const displayName = options.hideName ? '???' : speaker.name;
  const name = `${displayName} ${verb} :`;
  return buildOpEmbed(options.variant).setAuthor({ name, iconURL }).setThumbnail(imageUrl).setDescription(text);
}

const DIALOGUE_VERBS = {
  say: 'a dit',
  reply: 'a répondu',
  exclaim: "s'est exclamé",
} as const;

type DialogueVerb = keyof typeof DIALOGUE_VERBS;
