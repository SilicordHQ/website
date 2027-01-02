# DiscordGuildChannelCreate

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordguildchannelcreate/)

## DiscordGuildChannelCreate

```swift
struct DiscordGuildChannelCreate
```

A request to create a non-thread guild channel. Omit `kind` for Discord's text channel default.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannelcreate/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildChannelRequests.swift#L2)

## DiscordGuildChannelCreate.encode(to:)

```swift
func encode(to encoder: any Encoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannelcreate/encode%28to%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildChannelRequests.swift#L16)

## DiscordGuildChannelCreate.init(name:kind:settings:)

```swift
init(name: String, kind: DiscordGuildField<DiscordChannelType> = .omitted, settings: DiscordGuildChannelSettings = .init())
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannelcreate/init%28name%3Akind%3Asettings%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildChannelRequests.swift#L7)

## DiscordGuildChannelCreate.kind

```swift
var kind: DiscordGuildField<DiscordChannelType>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannelcreate/kind/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildChannelRequests.swift#L4)

## DiscordGuildChannelCreate.name

```swift
var name: String
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannelcreate/name/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildChannelRequests.swift#L3)

## DiscordGuildChannelCreate.settings

```swift
var settings: DiscordGuildChannelSettings
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannelcreate/settings/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildChannelRequests.swift#L5)
