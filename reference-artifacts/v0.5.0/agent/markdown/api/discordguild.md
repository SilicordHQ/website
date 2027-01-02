# DiscordGuild

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordguild/)

## DiscordGuild

```swift
struct DiscordGuild
```

The guild snapshot returned by Get Guild and Modify Guild, not a Gateway guild.

[DocC](/reference/v0.5.0/documentation/silicord/discordguild/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuild.swift#L2)

## DiscordGuild.afkChannelID

```swift
let afkChannelID: ChannelID?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguild/afkchannelid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuild.swift#L14)

## DiscordGuild.afkTimeout

```swift
let afkTimeout: Int
```

The AFK timeout in seconds.

[DocC](/reference/v0.5.0/documentation/silicord/discordguild/afktimeout/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuild.swift#L16)

## DiscordGuild.applicationID

```swift
let applicationID: ApplicationID?
```

The creating application, when applicable.

[DocC](/reference/v0.5.0/documentation/silicord/discordguild/applicationid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuild.swift#L13)

## DiscordGuild.approximateMemberCount

```swift
let approximateMemberCount: Int?
```

Included when Discord returns counts for Get Guild.

[DocC](/reference/v0.5.0/documentation/silicord/discordguild/approximatemembercount/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuild.swift#L46)

## DiscordGuild.approximatePresenceCount

```swift
let approximatePresenceCount: Int?
```

Included when Discord returns counts for Get Guild.

[DocC](/reference/v0.5.0/documentation/silicord/discordguild/approximatepresencecount/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuild.swift#L48)

## DiscordGuild.banner

```swift
let banner: String?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguild/banner/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuild.swift#L9)

## DiscordGuild.defaultMessageNotifications

```swift
let defaultMessageNotifications: DiscordGuildNotificationLevel
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguild/defaultmessagenotifications/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuild.swift#L20)

## DiscordGuild.description

```swift
let description: String?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguild/description/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuild.swift#L10)

## DiscordGuild.discoverySplash

```swift
let discoverySplash: String?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguild/discoverysplash/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuild.swift#L8)

## DiscordGuild.emojis

```swift
let emojis: [DiscordCustomEmoji]
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguild/emojis/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuild.swift#L23)

## DiscordGuild.explicitContentFilter

```swift
let explicitContentFilter: DiscordGuildContentFilter
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguild/explicitcontentfilter/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuild.swift#L21)

## DiscordGuild.features

```swift
let features: [DiscordGuildFeature]
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguild/features/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuild.swift#L25)

## DiscordGuild.icon

```swift
let icon: String?
```

The guild's icon hash, when set.

[DocC](/reference/v0.5.0/documentation/silicord/discordguild/icon/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuild.swift#L6)

## DiscordGuild.id

```swift
let id: GuildID
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguild/id/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuild.swift#L3)

## DiscordGuild.incidentsData

```swift
let incidentsData: DiscordGuildIncidents?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguild/incidentsdata/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuild.swift#L49)

## DiscordGuild.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguild/init%28from%3A%29/)

## DiscordGuild.maxMembers

```swift
let maxMembers: Int?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguild/maxmembers/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuild.swift#L34)

## DiscordGuild.maxPresences

```swift
let maxPresences: Int?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguild/maxpresences/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuild.swift#L33)

## DiscordGuild.maxStageVideoChannelUsers

```swift
let maxStageVideoChannelUsers: Int?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguild/maxstagevideochannelusers/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuild.swift#L36)

## DiscordGuild.maxVideoChannelUsers

```swift
let maxVideoChannelUsers: Int?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguild/maxvideochannelusers/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuild.swift#L35)

## DiscordGuild.mfaLevel

```swift
let mfaLevel: Int
```

The numeric moderation MFA level, including unrecognized values.

[DocC](/reference/v0.5.0/documentation/silicord/discordguild/mfalevel/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuild.swift#L27)

## DiscordGuild.name

```swift
let name: String
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguild/name/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuild.swift#L4)

## DiscordGuild.nsfwLevel

```swift
let nsfwLevel: Int
```

The numeric age-restriction level, including unrecognized values.

[DocC](/reference/v0.5.0/documentation/silicord/discordguild/nsfwlevel/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuild.swift#L43)

## DiscordGuild.ownerID

```swift
let ownerID: UserID
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguild/ownerid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuild.swift#L11)

## DiscordGuild.preferredLocale

```swift
let preferredLocale: String
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguild/preferredlocale/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuild.swift#L41)

## DiscordGuild.premiumProgressBarEnabled

```swift
let premiumProgressBarEnabled: Bool
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguild/premiumprogressbarenabled/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuild.swift#L44)

## DiscordGuild.premiumSubscriptionCount

```swift
let premiumSubscriptionCount: Int?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguild/premiumsubscriptioncount/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuild.swift#L40)

## DiscordGuild.premiumTier

```swift
let premiumTier: Int
```

The numeric Server Boost tier, including unrecognized values.

[DocC](/reference/v0.5.0/documentation/silicord/discordguild/premiumtier/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuild.swift#L39)

## DiscordGuild.publicUpdatesChannelID

```swift
let publicUpdatesChannelID: ChannelID?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguild/publicupdateschannelid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuild.swift#L31)

## DiscordGuild.roles

```swift
let roles: [DiscordRole]
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguild/roles/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuild.swift#L22)

## DiscordGuild.rulesChannelID

```swift
let rulesChannelID: ChannelID?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguild/ruleschannelid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuild.swift#L30)

## DiscordGuild.safetyAlertsChannelID

```swift
let safetyAlertsChannelID: ChannelID?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguild/safetyalertschannelid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuild.swift#L32)

## DiscordGuild.splash

```swift
let splash: String?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguild/splash/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuild.swift#L7)

## DiscordGuild.stickers

```swift
let stickers: [DiscordSticker]?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguild/stickers/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuild.swift#L24)

## DiscordGuild.systemChannelFlags

```swift
let systemChannelFlags: DiscordGuildSystemChannelFlags
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguild/systemchannelflags/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuild.swift#L29)

## DiscordGuild.systemChannelID

```swift
let systemChannelID: ChannelID?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguild/systemchannelid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuild.swift#L28)

## DiscordGuild.vanityURLCode

```swift
let vanityURLCode: String?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguild/vanityurlcode/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuild.swift#L37)

## DiscordGuild.verificationLevel

```swift
let verificationLevel: DiscordGuildVerificationLevel
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguild/verificationlevel/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuild.swift#L19)

## DiscordGuild.widgetChannelID

```swift
let widgetChannelID: ChannelID?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguild/widgetchannelid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuild.swift#L18)

## DiscordGuild.widgetEnabled

```swift
let widgetEnabled: Bool?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguild/widgetenabled/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuild.swift#L17)
