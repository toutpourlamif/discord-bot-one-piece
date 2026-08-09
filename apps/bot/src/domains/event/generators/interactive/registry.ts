import type { InteractiveGenerator } from '../../types.js';

import { aceEmotionsTest } from './ace-emotions-test.js';
import { barrelFound } from './barrel-found.js';
import { cheatTeleport } from './cheat-teleport.js';
import { alvidaChase } from './dawn/alvida-chase.js';
import { kobySeaRescue } from './dawn/koby-sea-rescue.js';
import { kobyEncounter } from './koby-encounter.js';

export const interactiveGenerators: Array<InteractiveGenerator> = [
  barrelFound,
  cheatTeleport,
  kobyEncounter,
  kobySeaRescue,
  alvidaChase,
  aceEmotionsTest,
];
