import type { Character } from '../../character/types.js';

export function getCaptain(members: Array<Character>): Character | undefined {
  return members.find((member) => member.isCaptain);
}
