import type { DialogueSpeaker } from '../../../discord/utils/index.js';
import type { Character } from '../types.js';

export function getDialogueSpeakerFromCharacter(character: Character): DialogueSpeaker {
  return { name: character.name, path: character.path ?? '' };
}
