# DiscordGuildWidgetSettings

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordguildwidgetsettings/)

## DiscordGuildWidgetSettings

```swift
struct DiscordGuildWidgetSettings
```

A guild's widget configuration, not the public widget.

[DocC](/reference/v0.4.0/documentation/silicord/discordguildwidgetsettings/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordGuildMetadata.swift#L2)

## DiscordGuildWidgetSettings.channelID

```swift
let channelID: ChannelID?
```

The invite channel, or nil if the widget does not generate an invite.

[DocC](/reference/v0.4.0/documentation/silicord/discordguildwidgetsettings/channelid/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordGuildMetadata.swift#L5)

## DiscordGuildWidgetSettings.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.4.0/documentation/silicord/discordguildwidgetsettings/init%28from%3A%29/)

## DiscordGuildWidgetSettings.isEnabled

```swift
let isEnabled: Bool
```

[DocC](/reference/v0.4.0/documentation/silicord/discordguildwidgetsettings/isenabled/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordGuildMetadata.swift#L3)
