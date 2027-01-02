# Discord bot setup

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

Use a dedicated test application, guild (Discord server), and ordinary guild text channel. Use the Discord client to send test messages and invoke commands as a user; the program authenticates only as the bot.

## Install the application in the test guild

1. In the [Discord Developer Portal](https://discord.com/developers/applications), create or select the test application. On **General Information**, copy its **Application ID**. This is the ID for command registration, not the bot user's ID.
2. On **Installation**, configure **Guild Install** with the `bot` and `applications.commands` scopes. Open the install link and add the app to the test guild using an account authorized to install apps there. See [Discord's installation walkthrough](https://docs.discord.com/developers/quick-start/getting-started#installing-your-app).
3. Check the bot role and the test channel's overrides. Give the bot **View Channel** for the read-only example, and also **Send Messages** to run the ping bot. **Read Message History** is not needed by the ping example, which listens for new messages. Do not grant Administrator. Slash commands also require the invoking member to be allowed to use application commands in the channel. See [Discord permissions](https://docs.discord.com/developers/topics/permissions).
4. For the ping example only, enable **Message Content Intent** on the application's **Bot** page. The executable requests both `.guildMessages` and `.messageContent`. The slash example requests `.guilds` and needs no privileged intent. For slash commands, leave **Interactions Endpoint URL** unset so Discord sends interactions over the [Gateway rather than HTTP](https://docs.discord.com/developers/interactions/receiving-and-responding#receiving-an-interaction).

For resource management, grant only the permissions for the [guild resource operations](/reference/v0.5.0/markdown/guides/guild-resources.md) you use. Listing guild members needs application access to the privileged Guild Members intent even without a Gateway connection.

To try [rich channel messages](/reference/v0.5.0/markdown/guides/rich-messages.md#send-and-edit-a-channel-message), also grant **Embed Links** in the test channel. The REST example does not need a Gateway connection or Message Content Intent.

Intents select event data; they do not grant channel permissions. For details on what each event needs, see the [Gateway guide](/reference/v0.5.0/markdown/guides/gateway.md#select-intents).

## Set the process environment

In the Discord client, enable Developer Mode to copy the test server and channel IDs. Use the bot token from the application's **Bot** page, not an OAuth client secret, application public key, or user token.

- `DISCORD_BOT_TOKEN`: Raw bot token, without the `Bot ` prefix. Required for both example bots and the read-only REST sample.
- `DISCORD_TEST_CHANNEL_ID`: Test text channel ID. Required by the ping bot and read-only REST sample.
- `DISCORD_APPLICATION_ID`: Application ID from General Information. Required by the slash command bot.
- `DISCORD_TEST_GUILD_ID`: Test server ID. Required by the slash command bot.

Prefer a secret manager that injects the token into the process environment. For an interactive run, this example uses a private macOS zsh session with shell tracing off. The prompt reads the token without echoing it or placing it in the command line.

```zsh
read -rs 'DISCORD_BOT_TOKEN?Bot token: '
printf '\n'
export DISCORD_BOT_TOKEN

export DISCORD_TEST_CHANNEL_ID='<test text channel ID>'
export DISCORD_APPLICATION_ID='<application ID>'
export DISCORD_TEST_GUILD_ID='<test server ID>'
```

Replace the ID placeholders with decimal IDs. Set only the variables needed by the example you are running. Keep the token out of source, shell history, screenshots, logs, and command-line arguments. Run the example in the same shell, then use `unset DISCORD_BOT_TOKEN` when finished. If a token is exposed, rotate it in the Developer Portal.

**SwiftPM does not load `.env` files.** The ping and slash executables read the process environment and do not load a credential file themselves. The framework's separate smoke-test tools are not required here.

Next, [run the ping bot and slash command examples](/reference/v0.5.0/markdown/guides/examples.md).
