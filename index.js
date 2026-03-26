const { Client, GatewayIntentBits, ActivityType, EmbedBuilder, ActionRowBuilder, StringSelectMenuBuilder, ButtonBuilder, ButtonStyle, PermissionsBitField } = require('discord.js');

const client = new Client({
    intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent]
});

const db = new Map();

client.once('ready', async () => {
    console.log(`✅ ${client.user.tag} is Global and Online!`);
    
    client.user.setPresence({
        activities: [{ name: `gg/tho | With ${client.guilds.cache.size} Servers!`, type: ActivityType.Streaming, url: "https://www.twitch.tv/discord" }],
        status: 'idle',
    });

    const commands = [
        { name: 'help', description: 'Select language and view all command categories' },
        { name: 'afk', description: 'Set AFK status', options: [{ name: 'reason', type: 3 }] },
        { name: 'avatar', description: 'Show user avatar with sizes', options: [{ name: 'user', type: 6 }] },
        { name: 'ban', description: 'Ban a member', options: [{ name: 'user', type: 6, required: true }] },
        { name: 'nuke', description: 'Nuke current channel' },
        { name: 'boom-game', description: 'Start Boom game', options: [{ name: 'channel', type: 7, required: true }] }
    ];

    await client.application.commands.set(commands);
});

client.on('interactionCreate', async interaction => {
    if (!interaction.isChatInputCommand() && !interaction.isButton() && !interaction.isStringSelectMenu()) return;

    // --- HELP & CATEGORY BUTTONS ---
    if (interaction.commandName === 'help') {
        const embed = new EmbedBuilder()
            .setTitle("🌐 Foreign Affairs | Global Help Center")
            .setDescription("Please select your language first to unlock the category buttons.")
            .setColor("#2f3136");

        const langRow = new ActionRowBuilder().addComponents(
            new StringSelectMenuBuilder().setCustomId('help_lang').setPlaceholder('Select Language').addOptions([
                { label: 'English', value: 'en', emoji: '🇺🇸' }, { label: 'Turkish', value: 'tr', emoji: '🇹🇷' }
            ])
        );

        return interaction.reply({ embeds: [embed], components: [langRow], ephemeral: true });
    }

    // Dil seçildikten sonra butonların gelmesi mantığı (Simüle edildi)
    if (interaction.customId === 'help_lang') {
        const categoryRow = new ActionRowBuilder().addComponents(
            new ButtonBuilder().setCustomId('cat_roles').setLabel('Roles').setStyle(ButtonStyle.Secondary).setEmoji('🛡️'),
            new ButtonBuilder().setCustomId('cat_emojis').setLabel('Emojis').setStyle(ButtonStyle.Secondary).setEmoji('😂'),
            new ButtonBuilder().setCustomId('cat_members').setLabel('Members').setStyle(ButtonStyle.Secondary).setEmoji('👥'),
            new ButtonBuilder().setCustomId('cat_stickers').setLabel('Stickers').setStyle(ButtonStyle.Secondary).setEmoji('🖼️')
        );
        return interaction.update({ content: "### Category Selection", components: [categoryRow] });
    }

    // --- AVATAR SYSTEM ---
    if (interaction.commandName === 'avatar') {
        const target = interaction.options.getUser('user') || interaction.user;
        const row = new ActionRowBuilder().addComponents(
            new ButtonBuilder().setLabel('1024x').setStyle(ButtonStyle.Link).setURL(target.displayAvatarURL({ size: 1024 })),
            new ButtonBuilder().setLabel('512x').setStyle(ButtonStyle.Link).setURL(target.displayAvatarURL({ size: 512 }))
        );
        return interaction.reply({ content: `${target.username}'s Avatar:`, components: [row] });
    }
});

client.login(process.env.BOT_TOKEN);
