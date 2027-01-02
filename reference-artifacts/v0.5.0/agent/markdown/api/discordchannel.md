# DiscordChannel

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordchannel/)

## DiscordChannel

```swift
struct DiscordChannel
```

A Discord channel with shared identifiers and details selected by its numeric type.

A missing or null response field is nil. An empty array, zero, or false is
preserved as a supplied value. Nested values are not synthesized for partial payloads.

[DocC](/reference/v0.5.0/documentation/silicord/discordchannel/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannel.swift#L61)

## DiscordChannel.Details

```swift
enum Details
```

[DocC](/reference/v0.5.0/documentation/silicord/discordchannel/details-swift.enum/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannel.swift#L79)

## DiscordChannel.Details.directMessage(_:)

```swift
case directMessage(DiscordDirectMessageChannel)
```

A one-to-one or group direct-message payload.

[DocC](/reference/v0.5.0/documentation/silicord/discordchannel/details-swift.enum/directmessage%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannel.swift#L84)

## DiscordChannel.Details.guild(_:)

```swift
case guild(DiscordGuildChannel)
```

A non-thread guild channel, including a category.

[DocC](/reference/v0.5.0/documentation/silicord/discordchannel/details-swift.enum/guild%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannel.swift#L81)

## DiscordChannel.Details.thread(_:)

```swift
case thread(DiscordThreadChannel)
```

[DocC](/reference/v0.5.0/documentation/silicord/discordchannel/details-swift.enum/thread%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannel.swift#L82)

## DiscordChannel.Details.unknown

```swift
case unknown
```

An unrecognized kind without a guild ID. Shared fields remain available.

[DocC](/reference/v0.5.0/documentation/silicord/discordchannel/details-swift.enum/unknown/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannel.swift#L86)

## DiscordChannel.details

```swift
let details: Details
```

The payload for this kind of channel.

[DocC](/reference/v0.5.0/documentation/silicord/discordchannel/details-swift.property/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannel.swift#L77)

## DiscordChannel.flags

```swift
let flags: DiscordChannelFlags?
```

The channel flags, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordchannel/flags/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannel.swift#L75)

## DiscordChannel.guildID

```swift
let guildID: GuildID?
```

The containing guild, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordchannel/guildid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannel.swift#L69)

## DiscordChannel.id

```swift
let id: ChannelID
```

The channel's identifier.

[DocC](/reference/v0.5.0/documentation/silicord/discordchannel/id/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannel.swift#L63)

## DiscordChannel.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordchannel/init%28from%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannel.swift#L94)

## DiscordChannel.kind

```swift
var kind: DiscordChannelType { get }
```

The typed view of the numeric channel type.

[DocC](/reference/v0.5.0/documentation/silicord/discordchannel/kind/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannel.swift#L67)

## DiscordChannel.name

```swift
let name: String?
```

The channel's name, when available.

[DocC](/reference/v0.5.0/documentation/silicord/discordchannel/name/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannel.swift#L71)

## DiscordChannel.topic

```swift
let topic: String?
```

The channel's topic, when available.

[DocC](/reference/v0.5.0/documentation/silicord/discordchannel/topic/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannel.swift#L73)

## DiscordChannel.type

```swift
let type: Int
```

Discord's numeric channel type. Unknown values are preserved.

[DocC](/reference/v0.5.0/documentation/silicord/discordchannel/type/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannel.swift#L65)
