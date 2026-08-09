import { buildDialogueEmbed, buildOpEmbed } from '../../../../../discord/utils/index.js';
import type { InteractiveGenerator, Resolution } from '../../../types.js';
import { getCaptainSpeaker } from '../../utils.js';

import { KOBY_YOUNG } from './npcs.js';

export const kobySeaRescue: InteractiveGenerator = {
  key: 'mainstory.dawn.koby_rescue',
  isInteractive: true,
  seedScope: 'player',
  oneTime: true,
  conditions: (ctx) => ctx.player.travelStartZone === 'dawn',
  probability: () => 0.95,

  initialStep: 'driftingBoat',
  steps: {
    driftingBoat: {
      embed: () =>
        buildOpEmbed('info')
          .setTitle('Un canot à la dérive')
          .setDescription(
            'La vigie signale un canot qui dérive au loin. Recroquevillé au fond, un jeune homme épuisé, les vêtements en lambeaux — il sursaute en voyant le navire approcher.',
          ),
      choices: () => [{ id: 'approach', label: "S'approcher", goTo: 'strangerFlinches' }],
    },
    strangerFlinches: {
      embed: () =>
        buildDialogueEmbed(KOBY_YOUNG, "Restez loin ! ...Attendez. Vous... vous n'êtes pas avec elle ?", {
          emotion: 'scared',
          verb: 'exclaim',
          hideName: true,
        }),
      choices: () => [{ id: 'reassure', label: 'Le rassurer', goTo: 'captainReassures' }],
    },
    captainReassures: {
      embed: (_state, ctx) =>
        buildDialogueEmbed(
          getCaptainSpeaker(ctx),
          'Nous ne sommes pas avec Alvida. Tu peux baisser ta garde, personne ne te veut de mal ici.',
          {
            verb: 'reply',
          },
        ),
      choices: () => [{ id: 'ask', label: 'Lui demander qui il est', goTo: 'askQuestion' }],
    },
    askQuestion: {
      embed: () => buildOpEmbed('info').setDescription("Le jeune homme vous observe, encore méfiant. Comment l'aborder ?"),
      choices: () => [
        { id: 'warm', label: "« Tu n'as rien à craindre. Comment tu t'appelles ? »", goTo: 'strangerOpensWarm' },
        { id: 'direct', label: '« Qui es-tu, et de quoi as-tu si peur ? »', goTo: 'strangerOpensDirect' },
      ],
    },
    strangerOpensWarm: {
      embed: () =>
        buildDialogueEmbed(KOBY_YOUNG, "Merci... Je... je m'appelle Koby. Je servais de mousse sur le navire de la pirate Alvida.", {
          emotion: 'crying',
        }),
      choices: () => [{ id: 'next', label: 'Suivant', goTo: 'dreamOfMarineWarm' }],
    },
    strangerOpensDirect: {
      embed: () =>
        buildDialogueEmbed(KOBY_YOUNG, "...Koby. Je m'appelle Koby. Je servais de mousse sur le navire de la pirate Alvida.", {
          emotion: 'scared',
        }),
      choices: () => [{ id: 'next', label: 'Suivant', goTo: 'dreamOfMarineDirect' }],
    },
    dreamOfMarineWarm: {
      embed: () =>
        buildDialogueEmbed(
          KOBY_YOUNG,
          "Je me suis enfui. Je... je veux devenir Marine, un jour. Mais si elle me retrouve avant que j'en ai eu la chance...",
          { emotion: 'crying' },
        ),
      choices: () => [{ id: 'welcome', label: 'Accueillir Koby à bord', resolve: welcomeKobyWarm }],
    },
    dreamOfMarineDirect: {
      embed: () =>
        buildDialogueEmbed(KOBY_YOUNG, "Je me suis enfui. Je veux devenir Marine, un jour. Si elle me retrouve, c'est fini pour moi.", {
          emotion: 'scared',
        }),
      choices: () => [{ id: 'welcome', label: 'Accueillir Koby à bord', resolve: welcomeKobyNeutral }],
    },
  },
};

function welcomeKobyWarm(): Resolution {
  return {
    embed: buildOpEmbed('success')
      .setTitle('Koby rejoint votre équipage.')
      .setDescription('Encore secoué, mais rassuré par votre accueil — un poids semble déjà lui retomber des épaules.'),
    effects: [
      { type: 'recruitCharacter', templateName: 'Koby' },
      { type: 'changeStat', stat: 'charisme', amount: 2 },
    ],
    resolutionType: 'mainstory.dawn.koby_rescue.resolved',
    hasConsequences: true,
  };
}

function welcomeKobyNeutral(): Resolution {
  return {
    embed: buildOpEmbed('success').setTitle('Koby rejoint votre équipage.').setDescription('Encore secoué, mais soulagé.'),
    effects: [{ type: 'recruitCharacter', templateName: 'Koby' }],
    resolutionType: 'mainstory.dawn.koby_rescue.resolved',
    hasConsequences: true,
  };
}
