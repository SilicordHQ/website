# DiscordGuildEdit

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordguildedit/)

## DiscordGuildEdit

```swift
struct DiscordGuildEdit
```

A partial update of the settings supported by Modify Guild.

Nil omits non-nullable settings. Use ``DiscordGuildField`` to omit, send null,
or replace a nullable setting. Discord checks permissions and feature requirements.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildedit/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRequests.swift#L56)

## DiscordGuildEdit.afkChannelID

```swift
var afkChannelID: DiscordGuildField<ChannelID>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildedit/afkchannelid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRequests.swift#L61)

## DiscordGuildEdit.afkTimeout

```swift
var afkTimeout: Int?
```

The AFK timeout in seconds: 60, 300, 900, 1800, or 3600.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildedit/afktimeout/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRequests.swift#L63)

## DiscordGuildEdit.banner

```swift
var banner: DiscordGuildField<DiscordGuildImage>
```

A 16:9 PNG or JPEG, or a GIF for a guild with the animated banner feature.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildedit/banner/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRequests.swift#L71)

## DiscordGuildEdit.defaultMessageNotifications

```swift
var defaultMessageNotifications: DiscordGuildField<DiscordGuildNotificationLevel>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildedit/defaultmessagenotifications/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRequests.swift#L59)

## DiscordGuildEdit.description

```swift
var description: DiscordGuildField<String>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildedit/description/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRequests.swift#L80)

## DiscordGuildEdit.discoverySplash

```swift
var discoverySplash: DiscordGuildField<DiscordGuildImage>
```

A 16:9 PNG or JPEG for a discoverable guild.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildedit/discoverysplash/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRequests.swift#L69)

## DiscordGuildEdit.encode(to:)

```swift
func encode(to encoder: any Encoder) throws
```

Encodes only supplied settings, with explicit nulls where requested.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildedit/encode%28to%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRequests.swift#L104)

## DiscordGuildEdit.explicitContentFilter

```swift
var explicitContentFilter: DiscordGuildField<DiscordGuildContentFilter>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildedit/explicitcontentfilter/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRequests.swift#L60)

## DiscordGuildEdit.features

```swift
var features: [DiscordGuildFeature]?
```

The feature list to send. Discord determines which features may change.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildedit/features/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRequests.swift#L79)

## DiscordGuildEdit.icon

```swift
var icon: DiscordGuildField<DiscordGuildImage>
```

A 1024×1024 PNG, JPEG, or GIF. Animation requires the animated icon feature.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildedit/icon/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRequests.swift#L65)

## DiscordGuildEdit.init(name:)

```swift
init(name: String? = nil)
```

Creates an edit that only changes the supplied name, if any.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildedit/init%28name%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRequests.swift#L84)

## DiscordGuildEdit.name

```swift
var name: String?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildedit/name/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRequests.swift#L57)

## DiscordGuildEdit.preferredLocale

```swift
var preferredLocale: DiscordGuildField<String>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildedit/preferredlocale/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRequests.swift#L77)

## DiscordGuildEdit.premiumProgressBarEnabled

```swift
var premiumProgressBarEnabled: Bool?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildedit/premiumprogressbarenabled/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRequests.swift#L81)

## DiscordGuildEdit.publicUpdatesChannelID

```swift
var publicUpdatesChannelID: DiscordGuildField<ChannelID>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildedit/publicupdateschannelid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRequests.swift#L75)

## DiscordGuildEdit.rulesChannelID

```swift
var rulesChannelID: DiscordGuildField<ChannelID>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildedit/ruleschannelid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRequests.swift#L74)

## DiscordGuildEdit.safetyAlertsChannelID

```swift
var safetyAlertsChannelID: DiscordGuildField<ChannelID>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildedit/safetyalertschannelid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRequests.swift#L76)

## DiscordGuildEdit.splash

```swift
var splash: DiscordGuildField<DiscordGuildImage>
```

A 16:9 PNG or JPEG for a guild with the invite splash feature.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildedit/splash/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRequests.swift#L67)

## DiscordGuildEdit.systemChannelFlags

```swift
var systemChannelFlags: DiscordGuildSystemChannelFlags?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildedit/systemchannelflags/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRequests.swift#L73)

## DiscordGuildEdit.systemChannelID

```swift
var systemChannelID: DiscordGuildField<ChannelID>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildedit/systemchannelid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRequests.swift#L72)

## DiscordGuildEdit.verificationLevel

```swift
var verificationLevel: DiscordGuildField<DiscordGuildVerificationLevel>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildedit/verificationlevel/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRequests.swift#L58)
