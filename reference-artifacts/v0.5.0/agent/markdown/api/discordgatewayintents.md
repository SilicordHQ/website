# DiscordGatewayIntents

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordgatewayintents/)

## DiscordGatewayIntents

```swift
struct DiscordGatewayIntents
```

Gateway intent flags for a Discord v10 Identify. An empty set requests no optional events.

Privileged intents must be enabled (and, where required, approved) for the bot.
Use ``init(rawValue:)`` to pass flags that Silicord does not yet name.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayintents/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayIntents.swift#L5)

## DiscordGatewayIntents.autoModerationConfiguration

```swift
static let autoModerationConfiguration: DiscordGatewayIntents
```

Auto Moderation rule lifecycle events.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayintents/automoderationconfiguration/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayIntents.swift#L49)

## DiscordGatewayIntents.autoModerationExecution

```swift
static let autoModerationExecution: DiscordGatewayIntents
```

Auto Moderation action execution events.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayintents/automoderationexecution/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayIntents.swift#L51)

## DiscordGatewayIntents.directMessagePolls

```swift
static let directMessagePolls: DiscordGatewayIntents
```

Direct message poll vote events.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayintents/directmessagepolls/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayIntents.swift#L55)

## DiscordGatewayIntents.directMessageReactions

```swift
static let directMessageReactions: DiscordGatewayIntents
```

Direct message reaction events.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayintents/directmessagereactions/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayIntents.swift#L41)

## DiscordGatewayIntents.directMessages

```swift
static let directMessages: DiscordGatewayIntents
```

Direct message lifecycle and channel pin events.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayintents/directmessages/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayIntents.swift#L39)

## DiscordGatewayIntents.directMessageTyping

```swift
static let directMessageTyping: DiscordGatewayIntents
```

Direct message typing events.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayintents/directmessagetyping/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayIntents.swift#L43)

## DiscordGatewayIntents.guildExpressions

```swift
static let guildExpressions: DiscordGatewayIntents
```

Guild emoji, sticker, and soundboard events.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayintents/guildexpressions/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayIntents.swift#L21)

## DiscordGatewayIntents.guildIntegrations

```swift
static let guildIntegrations: DiscordGatewayIntents
```

Integration lifecycle events.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayintents/guildintegrations/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayIntents.swift#L23)

## DiscordGatewayIntents.guildInvites

```swift
static let guildInvites: DiscordGatewayIntents
```

Guild invite events.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayintents/guildinvites/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayIntents.swift#L27)

## DiscordGatewayIntents.guildMembers

```swift
static let guildMembers: DiscordGatewayIntents
```

Guild member events and thread membership changes for other users.
Privileged. The bot's own membership updates do not require this intent.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayintents/guildmembers/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayIntents.swift#L17)

## DiscordGatewayIntents.guildMessagePolls

```swift
static let guildMessagePolls: DiscordGatewayIntents
```

Guild message poll vote events.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayintents/guildmessagepolls/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayIntents.swift#L53)

## DiscordGatewayIntents.guildMessageReactions

```swift
static let guildMessageReactions: DiscordGatewayIntents
```

Guild message reaction events.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayintents/guildmessagereactions/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayIntents.swift#L35)

## DiscordGatewayIntents.guildMessages

```swift
static let guildMessages: DiscordGatewayIntents
```

Guild message lifecycle events.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayintents/guildmessages/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayIntents.swift#L33)

## DiscordGatewayIntents.guildMessageTyping

```swift
static let guildMessageTyping: DiscordGatewayIntents
```

Guild typing events.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayintents/guildmessagetyping/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayIntents.swift#L37)

## DiscordGatewayIntents.guildModeration

```swift
static let guildModeration: DiscordGatewayIntents
```

Guild ban and audit log entry events.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayintents/guildmoderation/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayIntents.swift#L19)

## DiscordGatewayIntents.guildPresences

```swift
static let guildPresences: DiscordGatewayIntents
```

Guild presence events. Privileged.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayintents/guildpresences/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayIntents.swift#L31)

## DiscordGatewayIntents.guilds

```swift
static let guilds: DiscordGatewayIntents
```

Guild, role, channel, and thread lifecycle events, thread sync and bot
membership updates, and guild channel pin updates.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayintents/guilds/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayIntents.swift#L14)

## DiscordGatewayIntents.guildScheduledEvents

```swift
static let guildScheduledEvents: DiscordGatewayIntents
```

Guild scheduled event lifecycle and subscription events.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayintents/guildscheduledevents/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayIntents.swift#L47)

## DiscordGatewayIntents.guildVoiceStates

```swift
static let guildVoiceStates: DiscordGatewayIntents
```

Guild voice state and voice channel effect events.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayintents/guildvoicestates/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayIntents.swift#L29)

## DiscordGatewayIntents.guildWebhooks

```swift
static let guildWebhooks: DiscordGatewayIntents
```

Webhook update events.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayintents/guildwebhooks/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayIntents.swift#L25)

## DiscordGatewayIntents.init(rawValue:)

```swift
init(rawValue: UInt64)
```

Creates a set without discarding unknown bits.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayintents/init%28rawvalue%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayIntents.swift#L10)

## DiscordGatewayIntents.messageContent

```swift
static let messageContent: DiscordGatewayIntents
```

Controls access to message content fields; does not subscribe to events. Privileged.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayintents/messagecontent/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayIntents.swift#L45)

## DiscordGatewayIntents.rawValue

```swift
let rawValue: UInt64
```

The bitmask sent to Discord.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayintents/rawvalue/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayIntents.swift#L7)
