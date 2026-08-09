import { buildOpEmbed } from '../../../../../discord/utils/index.js';
import type { InteractiveGenerator, Resolution } from '../../../types.js';

export const alvidaChase: InteractiveGenerator = {
  key: 'mainstory.dawn.alvida_chase',
  isInteractive: true,
  seedScope: 'player',
  oneTime: true,
  conditions: (ctx) => ctx.zone === 'sea_east_blue' && ctx.history.has('mainstory.dawn.koby_rescue.resolved'),
  probability: () => 0.95,

  initialStep: 'sailSighted',
  steps: {
    sailSighted: {
      embed: () =>
        buildOpEmbed('warn')
          .setTitle("Une voile à l'horizon")
          .setDescription(
            "À peine Koby récupéré, une voile massive se découpe au loin — le navire d'Alvida, toujours à la recherche de son ancien mousse. Un combat frontal serait perdu d'avance.",
          ),
      choices: () => [
        { id: 'fog', label: 'Profiter du banc de brume', resolve: escapeViaFog },
        { id: 'channel', label: 'Couper par un chenal que Koby connaît', resolve: escapeViaChannel },
        { id: 'silence', label: 'Ramer en silence', resolve: escapeViaSilence },
      ],
    },
  },
};

function escapeViaFog(): Resolution {
  return {
    embed: buildOpEmbed('success')
      .setTitle('Noyés dans la brume')
      .setDescription("Le navire s'enfonce dans un banc de brume opportun. Quand elle se dissipe, la voile d'Alvida a disparu."),
    effects: [],
    resolutionType: 'mainstory.dawn.alvida_chase.resolved',
    hasConsequences: true,
  };
}

function escapeViaChannel(): Resolution {
  return {
    embed: buildOpEmbed('success')
      .setTitle('Le chenal de Koby')
      .setDescription(
        "Koby guide le navire dans un chenal peu profond qu'il connaît par cœur. Le navire d'Alvida, trop lourd, renonce à suivre.",
      ),
    effects: [],
    resolutionType: 'mainstory.dawn.alvida_chase.resolved',
    hasConsequences: true,
  };
}

function escapeViaSilence(): Resolution {
  return {
    embed: buildOpEmbed('success')
      .setTitle('Rames silencieuses')
      .setDescription("L'équipage rame en silence, retenant son souffle. La voile d'Alvida finit par s'éloigner sans vous avoir repérés."),
    effects: [],
    resolutionType: 'mainstory.dawn.alvida_chase.resolved',
    hasConsequences: true,
  };
}
