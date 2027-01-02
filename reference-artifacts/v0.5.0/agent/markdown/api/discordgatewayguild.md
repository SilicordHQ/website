# DiscordGatewayGuild

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguild/)

## DiscordGatewayGuild

```swift
struct DiscordGatewayGuild
```

Guild data shared by available GUILD_CREATE and GUILD_UPDATE payloads, not a REST snapshot.

Updates may omit fields. Omitted fields do not describe the current state.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguild/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L6)

## DiscordGatewayGuild.afkChannelID

```swift
let afkChannelID: DiscordGatewayField<ChannelID>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguild/afkchannelid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L16)

## DiscordGatewayGuild.afkTimeout

```swift
let afkTimeout: Int?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguild/afktimeout/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L17)

## DiscordGatewayGuild.applicationID

```swift
let applicationID: DiscordGatewayField<ApplicationID>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguild/applicationid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L15)

## DiscordGatewayGuild.banner

```swift
let banner: DiscordGatewayField<String>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguild/banner/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L12)

## DiscordGatewayGuild.defaultMessageNotifications

```swift
let defaultMessageNotifications: DiscordGuildNotificationLevel?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguild/defaultmessagenotifications/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L21)

## DiscordGatewayGuild.description

```swift
let description: DiscordGatewayField<String>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguild/description/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L13)

## DiscordGatewayGuild.discoverySplash

```swift
let discoverySplash: DiscordGatewayField<String>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguild/discoverysplash/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L11)

## DiscordGatewayGuild.emojis

```swift
let emojis: [DiscordCustomEmoji]?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguild/emojis/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L24)

## DiscordGatewayGuild.explicitContentFilter

```swift
let explicitContentFilter: DiscordGuildContentFilter?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguild/explicitcontentfilter/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L22)

## DiscordGatewayGuild.features

```swift
let features: [DiscordGuildFeature]?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguild/features/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L26)

## DiscordGatewayGuild.icon

```swift
let icon: DiscordGatewayField<String>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguild/icon/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L9)

## DiscordGatewayGuild.id

```swift
let id: GuildID
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguild/id/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L7)

## DiscordGatewayGuild.incidentsData

```swift
let incidentsData: DiscordGatewayField<DiscordGuildIncidents>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguild/incidentsdata/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L43)

## DiscordGatewayGuild.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguild/init%28from%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L76)

## DiscordGatewayGuild.maxMembers

```swift
let maxMembers: Int?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguild/maxmembers/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L34)

## DiscordGatewayGuild.maxPresences

```swift
let maxPresences: DiscordGatewayField<Int>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguild/maxpresences/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L33)

## DiscordGatewayGuild.maxStageVideoChannelUsers

```swift
let maxStageVideoChannelUsers: Int?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguild/maxstagevideochannelusers/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L36)

## DiscordGatewayGuild.maxVideoChannelUsers

```swift
let maxVideoChannelUsers: Int?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguild/maxvideochannelusers/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L35)

## DiscordGatewayGuild.mfaLevel

```swift
let mfaLevel: Int?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguild/mfalevel/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L27)

## DiscordGatewayGuild.name

```swift
let name: String?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguild/name/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L8)

## DiscordGatewayGuild.nsfwLevel

```swift
let nsfwLevel: Int?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguild/nsfwlevel/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L41)

## DiscordGatewayGuild.ownerID

```swift
let ownerID: UserID?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguild/ownerid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L14)

## DiscordGatewayGuild.preferredLocale

```swift
let preferredLocale: String?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguild/preferredlocale/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L40)

## DiscordGatewayGuild.premiumProgressBarEnabled

```swift
let premiumProgressBarEnabled: Bool?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguild/premiumprogressbarenabled/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L42)

## DiscordGatewayGuild.premiumSubscriptionCount

```swift
let premiumSubscriptionCount: Int?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguild/premiumsubscriptioncount/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L39)

## DiscordGatewayGuild.premiumTier

```swift
let premiumTier: Int?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguild/premiumtier/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L38)

## DiscordGatewayGuild.publicUpdatesChannelID

```swift
let publicUpdatesChannelID: DiscordGatewayField<ChannelID>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguild/publicupdateschannelid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L31)

## DiscordGatewayGuild.roles

```swift
let roles: [DiscordRole]?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguild/roles/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L23)

## DiscordGatewayGuild.rulesChannelID

```swift
let rulesChannelID: DiscordGatewayField<ChannelID>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguild/ruleschannelid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L30)

## DiscordGatewayGuild.safetyAlertsChannelID

```swift
let safetyAlertsChannelID: DiscordGatewayField<ChannelID>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguild/safetyalertschannelid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L32)

## DiscordGatewayGuild.splash

```swift
let splash: DiscordGatewayField<String>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguild/splash/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L10)

## DiscordGatewayGuild.stickers

```swift
let stickers: [DiscordSticker]?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguild/stickers/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L25)

## DiscordGatewayGuild.systemChannelFlags

```swift
let systemChannelFlags: DiscordGuildSystemChannelFlags?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguild/systemchannelflags/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L29)

## DiscordGatewayGuild.systemChannelID

```swift
let systemChannelID: DiscordGatewayField<ChannelID>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguild/systemchannelid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L28)

## DiscordGatewayGuild.vanityURLCode

```swift
let vanityURLCode: DiscordGatewayField<String>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguild/vanityurlcode/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L37)

## DiscordGatewayGuild.verificationLevel

```swift
let verificationLevel: DiscordGuildVerificationLevel?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguild/verificationlevel/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L20)

## DiscordGatewayGuild.widgetChannelID

```swift
let widgetChannelID: DiscordGatewayField<ChannelID>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguild/widgetchannelid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L19)

## DiscordGatewayGuild.widgetEnabled

```swift
let widgetEnabled: Bool?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayguild/widgetenabled/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayGuildEvents.swift#L18)
