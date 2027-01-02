# DiscordInteractionInstallationOwners

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordinteractioninstallationowners/)

## DiscordInteractionInstallationOwners

```swift
struct DiscordInteractionInstallationOwners
```

The owners of installations that authorized a particular interaction.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractioninstallationowners/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L70)

## DiscordInteractionInstallationOwners.guild

```swift
let guild: GuildOwner?
```

The guild-install owner, when authorized by that installation type.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractioninstallationowners/guild/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L80)

## DiscordInteractionInstallationOwners.GuildOwner

```swift
enum GuildOwner
```

The guild-install owner or the bot DM sentinel Discord supplies in its place.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractioninstallationowners/guildowner/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L72)

## DiscordInteractionInstallationOwners.GuildOwner.botDM

```swift
case botDM
```

A DM with the app's bot. Discord sends `"0"`, not a guild ID.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractioninstallationowners/guildowner/botdm/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L76)

## DiscordInteractionInstallationOwners.GuildOwner.guild(_:)

```swift
case guild(GuildID)
```

The authorizing guild installation.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractioninstallationowners/guildowner/guild%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L74)

## DiscordInteractionInstallationOwners.unrecognized

```swift
let unrecognized: [Int : InstallationOwnerID]
```

Owner IDs associated with installation codes not yet recognized by Silicord.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractioninstallationowners/unrecognized/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L84)

## DiscordInteractionInstallationOwners.user

```swift
let user: UserID?
```

The user-install owner, when authorized by that installation type.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractioninstallationowners/user/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L82)
