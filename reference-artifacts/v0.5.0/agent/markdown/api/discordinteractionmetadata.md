# DiscordInteractionMetadata

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordinteractionmetadata/)

## DiscordInteractionMetadata

```swift
struct DiscordInteractionMetadata
```

Source and caller information common to supported command interactions.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionmetadata/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L38)

## DiscordInteractionMetadata.applicationID

```swift
let applicationID: ApplicationID
```

The application that received the interaction.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionmetadata/applicationid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L42)

## DiscordInteractionMetadata.applicationPermissions

```swift
let applicationPermissions: DiscordPermissionBits?
```

The application's permissions at the invocation location, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionmetadata/applicationpermissions/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L58)

## DiscordInteractionMetadata.attachmentSizeLimit

```swift
let attachmentSizeLimit: UInt64?
```

The attachment limit in bytes at the invocation location, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionmetadata/attachmentsizelimit/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L66)

## DiscordInteractionMetadata.authorizingInstallationOwners

```swift
let authorizingInstallationOwners: DiscordInteractionInstallationOwners?
```

The installation owners that authorized this interaction, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionmetadata/authorizinginstallationowners/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L64)

## DiscordInteractionMetadata.caller

```swift
let caller: DiscordUser
```

The user who invoked the interaction, not necessarily the authorizing installation owner.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionmetadata/caller/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L50)

## DiscordInteractionMetadata.channel

```swift
let channel: DiscordInteractionChannel?
```

The partial invocation channel, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionmetadata/channel/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L48)

## DiscordInteractionMetadata.channelID

```swift
let channelID: ChannelID?
```

The invocation channel ID, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionmetadata/channelid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L46)

## DiscordInteractionMetadata.context

```swift
var context: DiscordCommandContext? { get }
```

The invocation context, when supplied and recognized.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionmetadata/context/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L62)

## DiscordInteractionMetadata.contextType

```swift
let contextType: Int?
```

The original numeric invocation context, including unrecognized codes.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionmetadata/contexttype/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L60)

## DiscordInteractionMetadata.guildID

```swift
let guildID: GuildID?
```

The guild where the interaction occurred, not the command's registration guild.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionmetadata/guildid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L44)

## DiscordInteractionMetadata.guildLocale

```swift
let guildLocale: String?
```

The invocation guild's preferred locale, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionmetadata/guildlocale/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L56)

## DiscordInteractionMetadata.id

```swift
let id: InteractionID
```

The interaction's identifier.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionmetadata/id/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L40)

## DiscordInteractionMetadata.locale

```swift
let locale: String?
```

The caller's selected Discord locale, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionmetadata/locale/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L54)

## DiscordInteractionMetadata.member

```swift
let member: DiscordInteractionMember?
```

The caller's guild member information and effective permissions, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionmetadata/member/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L52)
