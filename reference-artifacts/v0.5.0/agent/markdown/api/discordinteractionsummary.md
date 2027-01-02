# DiscordInteractionSummary

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordinteractionsummary/)

## DiscordInteractionSummary

```swift
struct DiscordInteractionSummary
```

Safe identifiers and numeric discriminators from an unsupported or malformed interaction.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionsummary/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L18)

## DiscordInteractionSummary.applicationID

```swift
let applicationID: ApplicationID?
```

The receiving application, when decodable.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionsummary/applicationid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L22)

## DiscordInteractionSummary.channelID

```swift
let channelID: ChannelID?
```

The invocation channel, when supplied and decodable.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionsummary/channelid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L30)

## DiscordInteractionSummary.commandID

```swift
let commandID: ApplicationCommandID?
```

The command ID, if this is a command interaction and the ID decoded.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionsummary/commandid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L32)

## DiscordInteractionSummary.commandType

```swift
let commandType: Int?
```

The numeric application command type, if present and decodable on a command interaction.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionsummary/commandtype/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L34)

## DiscordInteractionSummary.guildID

```swift
let guildID: GuildID?
```

The invocation guild, when supplied and decodable.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionsummary/guildid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L28)

## DiscordInteractionSummary.id

```swift
let id: InteractionID?
```

The interaction's ID, when decodable.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionsummary/id/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L20)

## DiscordInteractionSummary.type

```swift
let type: Int?
```

Discord's interaction type, when decodable.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionsummary/type/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L24)

## DiscordInteractionSummary.version

```swift
let version: Int?
```

The interaction protocol version, when decodable.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionsummary/version/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L26)
