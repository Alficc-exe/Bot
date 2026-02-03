const {
  Client,
  GatewayIntentBits,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  Events
} = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

// ROLE / CHANNEL ID
const MEMBER_ROLE = "1467900833374142564";
const WHITELIST_ROLE = "1467900833386729573";
const WHITELIST_CHANNEL = "1467900838709039110";

client.once("ready", () => {
  console.log(`✅ BOT JE ONLINE kao ${client.user.tag}`);
});

// Kada neko uđe na server
client.on(Events.GuildMemberAdd, async member => {
  try {
    await member.roles.add(MEMBER_ROLE);
    console.log(`✅ Rola data: ${member.user.tag}`);
  } catch (err) {
    console.log("❌ Ne mogu da dodam member rolu:", err.message);
  }
});

// Klik na dugme
client.on(Events.InteractionCreate, async interaction => {
  if (!interaction.isButton()) return;

  if (interaction.customId === "whitelist_btn") {
    try {
      await interaction.member.roles.remove(MEMBER_ROLE);
      await interaction.member.roles.add(WHITELIST_ROLE);

      await interaction.reply({
        content: "✅ Uspešno si whitelistovan!",
        ephemeral: true
      });
    } catch (err) {
      console.log("❌ Greška kod rola:", err.message);
    }
  }
});

// Komanda !whitelist
client.on(Events.MessageCreate, async message => {
  if (message.author.bot) return;
  if (message.content !== "!whitelist") return;
  if (message.channel.id !== WHITELIST_CHANNEL) return;

  const row = new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setCustomId("whitelist_btn")
      .setLabel("Whitelist")
      .setStyle(ButtonStyle.Success)
  );

  await message.channel.send({
    content: "Klikni dugme ispod da se whitelistuješ @everyone",
    components: [row]
  });
});

// LOGIN PREKO ENV VARIJABLE
if (!process.env.TOKEN) {
  console.error("❌ TOKEN NIJE POSTAVLJEN!");
  process.exit(1);
}

client.login(process.env.TOKEN);
