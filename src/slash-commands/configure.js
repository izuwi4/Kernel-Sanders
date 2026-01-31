const { SlashCommandBuilder } = require('discord.js');
const settings = require('../settings');
const ENUMN = {
	EPHEMIRAL: 64, //only visible to user
    ADMIN_PERM: 8 //has admin permissions
}
/* command to change the role that is assigned in /assign_nickname */
module.exports = {
    data: new SlashCommandBuilder()
        .setName('configure')//name of the command
        .setDescription('changes how the bot is configured')//description of the command
        .setDefaultMemberPermissions(ENUMN.ADMIN_PERM)//only admins can use this command
        .addStringOption(option =>//the paramater
            option
                .setName('new_role')//name of paramater
                .setDescription('numeric ID of the new role')
                .setRequired(true)//is it needed
        ),

    async execute(interaction) {
        const newRole = interaction.options.getString('new_role'); //var for the new ID
        settings.changeSetting(newRole);//change the role in settings to be the new role
		await interaction.reply({ //finallyy reply to the initial slash command
			content: `changed the default ID to be ${newRole}`,//what will be said
			flags: ENUMN.EPHEMIRAL //will only be visible to the user
			
		})	
    }
};
