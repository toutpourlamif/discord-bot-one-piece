import { resolveCommand } from '../../../discord/command-registry.js';
import { ValidationError } from '../../../discord/errors.js';
import type { Command } from '../../../discord/types.js';
import { buildOpEmbed, getFormattedCommand } from '../../../discord/utils/index.js';

//TODO: remplir les clés utilisation et help pour chaque commande du jeu
export const helpCommand: Command = {
  names: { fr: 'help', en: 'help' },
  requiresSynchronization: false,
  utilisation: '<nom de la commande>',
  description: `La commande help sert à obtenir des informations sur les différentes commandes du bot.`,
  async handler({ message, args, guild }) {
    if (args[0] === undefined) {
      throw new ValidationError('Tu dois taper un nom de commande !');
    }
    const foundCommand = resolveCommand(args[0], guild.language);
    if (!foundCommand) {
      throw new ValidationError('Commande inconnue !');
    }
    const formattedCommandName = getFormattedCommand(guild, foundCommand);
    const embed = buildOpEmbed('info')
      .setTitle(`commande ${formattedCommandName}`)
      .setDescription(
        `${formattedCommandName} ${foundCommand.utilisation ?? 'Pas encore documentée'} \n\n ${foundCommand.description ?? 'Pas encore documentée'}`,
      );

    await message.reply({ embeds: [embed] });
  },
};
