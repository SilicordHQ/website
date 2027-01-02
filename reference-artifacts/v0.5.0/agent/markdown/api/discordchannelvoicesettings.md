# DiscordChannelVoiceSettings

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordchannelvoicesettings/)

## DiscordChannelVoiceSettings

```swift
struct DiscordChannelVoiceSettings
```

Settings reported for a voice or stage channel.

[DocC](/reference/v0.5.0/documentation/silicord/discordchannelvoicesettings/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannel.swift#L180)

## DiscordChannelVoiceSettings.bitrate

```swift
let bitrate: Int?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordchannelvoicesettings/bitrate/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannel.swift#L181)

## DiscordChannelVoiceSettings.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordchannelvoicesettings/init%28from%3A%29/)

## DiscordChannelVoiceSettings.rtcRegion

```swift
let rtcRegion: String?
```

Nil when Discord chooses the region or does not report it.

[DocC](/reference/v0.5.0/documentation/silicord/discordchannelvoicesettings/rtcregion/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannel.swift#L184)

## DiscordChannelVoiceSettings.userLimit

```swift
let userLimit: Int?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordchannelvoicesettings/userlimit/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannel.swift#L182)

## DiscordChannelVoiceSettings.videoQualityMode

```swift
let videoQualityMode: Int?
```

Discord's numeric video quality mode, when reported.

[DocC](/reference/v0.5.0/documentation/silicord/discordchannelvoicesettings/videoqualitymode/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannel.swift#L186)
