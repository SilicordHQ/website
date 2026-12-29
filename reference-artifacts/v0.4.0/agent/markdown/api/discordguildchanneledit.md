# DiscordGuildChannelEdit

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordguildchanneledit/)

## DiscordGuildChannelEdit

```swift
struct DiscordGuildChannelEdit
```

Changes to a non-thread guild channel, including categories.

[DocC](/reference/v0.4.0/documentation/silicord/discordguildchanneledit/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordGuildChannelRequests.swift#L29)

## DiscordGuildChannelEdit.convertTo

```swift
var convertTo: DiscordChannelType?
```

A conversion between text and announcement channels, where supported by the guild.

[DocC](/reference/v0.4.0/documentation/silicord/discordguildchanneledit/convertto/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordGuildChannelRequests.swift#L32)

## DiscordGuildChannelEdit.encode(to:)

```swift
func encode(to encoder: any Encoder) throws
```

[DocC](/reference/v0.4.0/documentation/silicord/discordguildchanneledit/encode%28to%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordGuildChannelRequests.swift#L43)

## DiscordGuildChannelEdit.init(name:convertTo:settings:)

```swift
init(name: String? = nil, convertTo: DiscordChannelType? = nil, settings: DiscordGuildChannelSettings = .init())
```

[DocC](/reference/v0.4.0/documentation/silicord/discordguildchanneledit/init%28name%3Aconvertto%3Asettings%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordGuildChannelRequests.swift#L35)

## DiscordGuildChannelEdit.name

```swift
var name: String?
```

[DocC](/reference/v0.4.0/documentation/silicord/discordguildchanneledit/name/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordGuildChannelRequests.swift#L30)

## DiscordGuildChannelEdit.settings

```swift
var settings: DiscordGuildChannelSettings
```

[DocC](/reference/v0.4.0/documentation/silicord/discordguildchanneledit/settings/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordGuildChannelRequests.swift#L33)
