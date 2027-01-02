# Run the example bots

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

Before running the examples, check the [toolchain requirements](/reference/v0.5.0/markdown/guides/installation.md) and [set up the test application, guild, intents, and environment](/reference/v0.5.0/markdown/guides/bot-setup.md). Run these executables one at a time so they do not compete for the same bot's Gateway connection.

From a development directory, get the published release:

```sh
git clone --branch v0.5.0 --single-branch \
  https://github.com/SilicordHQ/silicord.git silicord-v0.5.0
cd silicord-v0.5.0
git rev-parse HEAD
```

The revision should be `f6c095426d717f9044f0deecb4c5dbc91ccc6904`. Run the following commands from this checkout, not the website or a consumer package.

## Ping bot

Start the [tagged ping bot](https://github.com/SilicordHQ/silicord/blob/v0.5.0/Sources/SilicordPingBot/PingBot.swift) with `DISCORD_BOT_TOKEN` and `DISCORD_TEST_CHANNEL_ID` exported:

```sh
swift run silicord-ping-bot
```

After the bot connects, type exactly `!ping` in the configured channel in the Discord client. It should reply with `pong`. The executable ignores other channels, other text, and bot or webhook authors. It does not print a readiness banner. Stop it with Ctrl-C before starting another Gateway example.

To see the two sides of that flow in isolation, first [fetch bot and channel information over REST](/reference/v0.5.0/markdown/guides/rest.md#read-only-example), then [observe a typed Gateway event](/reference/v0.5.0/markdown/guides/gateway.md#observe-message-creation).

## Slash commands

With `DISCORD_BOT_TOKEN`, `DISCORD_APPLICATION_ID`, and `DISCORD_TEST_GUILD_ID` exported, deploy the [tagged slash bot's](https://github.com/SilicordHQ/silicord/blob/v0.5.0/Sources/SilicordSlashBot/SlashBot.swift) two commands to your dedicated test guild:

```sh
swift run silicord-slash-bot --deploy
```

This is a deliberate write: it upserts the two named guild commands and exits after reporting the number registered. It neither starts a Gateway connection nor bulk-overwrites the guild. Only deploy for a test application and scope where replacing these definitions is intended.

Then start the handlers:

```sh
swift run silicord-slash-bot --run
```

This mode lists the guild commands and binds the existing registered IDs before opening the Gateway. It does not deploy anything. Try the following in the test guild:

1. Open `/silicord-fruit` and type `ap` in the `fruit` option. Expect `apple` and `apricot` suggestions. Submit a value to receive an immediate reply visible only to you.
2. Run `/silicord-later`. It defers an ephemeral response, waits briefly, and edits the original to say `Done.` The client may show a brief loading state.

Stop the process with Ctrl-C. Stopping does not unregister the commands. See [command registration and routing](/reference/v0.5.0/markdown/guides/interactions.md) before adapting this example, and [interaction responses](/reference/v0.5.0/markdown/guides/interaction-responses.md) for autocomplete and deferral code.

For embeds, try the [standalone message history example's `--embed-demo`](https://github.com/SilicordHQ/examples/tree/main/message-history), which posts an embed-only message and replaces the embed. It uses REST without a Gateway connection. For the Swift APIs, see [Rich messages](/reference/v0.5.0/markdown/guides/rich-messages.md).

## Observe a partial message edit

The [Gateway consumer](/reference/v0.5.0/markdown/guides/gateway.md#observe-message-creation) shows how to open and cancel an event loop. Add this helper to that Swift target to inspect changes to the edit timestamp of a known test message. Call it for events from the same scoped consumer with a `ChannelID` and `MessageID`. Use the guild or direct message intent for the channel; this helper does not need Message Content.

```swift
import Silicord

func reportEditTimestamp(
    _ event: DiscordGatewayEvent, channel: ChannelID, message: MessageID
) {
    guard case .messageUpdate(let update) = event.payload,
          update.channelID == channel, update.id == message else { return }

    switch update.editedTimestamp {
    case .omitted:
        return
    case .null:
        print("Discord sent a null edit timestamp.")
    case .value(let timestamp):
        print("Edit timestamp: \(timestamp)")
    }
}
```

Edit the selected message in the Discord client. A dispatch that supplies the timestamp prints it; a dispatch that omits it prints nothing. This example does not write to Discord or keep a cache. If you use the same pattern to maintain state, keep an existing field on omission and [reload after a relevant gap](/reference/v0.5.0/markdown/guides/gateway.md#detect-event-loss). Let the surrounding `withEvents` scope handle shutdown rather than starting another Gateway for this helper.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| The package fails to build | Run the [platform checks](/reference/v0.5.0/markdown/guides/installation.md). The toolchain and the target's minimum macOS version both matter. |
| The executable asks for environment variables | Export them in the shell that launches `swift run`. Replace placeholders with decimal IDs and use the raw bot token. A `.env` file alone does not configure either executable. |
| Authentication fails or the bot never connects | Confirm the token belongs to the test application and has not been reset. Check the Gateway close code if your own client surfaces one. Discord uses `4014` for an intent the app is not allowed to request. |
| The ping bot runs but does not reply | Check the channel ID, the exact message, and the application-level Message Content Intent. Verify the bot can view the channel and send messages there; a role grant may be overridden at channel level. |
| The slash command is missing or the program asks for deployment | Compare application and guild IDs with the installation, confirm the deploy step succeeded in that guild, and verify that the invoking member may use application commands. |
| A slash command appears but the client reports no response | Confirm `--run` is still active for the same application and guild, that no Interactions Endpoint URL is set, and that a second client is not using the same bot. The example prints sanitized diagnostics for some failures; a visible command alone does not mean a handler is running. |
