import type { DialogueSpeaker } from '../../../discord/utils/index.js';
import { getDialogueSpeakerFromCharacter } from '../../character/utils/index.js';
import { getCaptain } from '../../crew/utils/get-captain.js';
import type { GeneratorContext } from '../types.js';

export function noCompute() {
  return { effects: [], state: {} };
}

export const noProbability = () => 0;

export function getCaptainSpeaker(ctx: GeneratorContext): DialogueSpeaker {
  return getDialogueSpeakerFromCharacter(getCaptain(ctx.crew.members)!);
}
