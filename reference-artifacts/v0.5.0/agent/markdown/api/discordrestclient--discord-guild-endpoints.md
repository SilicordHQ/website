# DiscordRESTClient: DiscordGuildEndpoints

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/)

## DiscordRESTClient.currentUserGuilds(before:after:limit:shard:withCounts:)

```swift
func currentUserGuilds(before: GuildID? = nil, after: GuildID? = nil, limit: Int? = nil, shard: Int? = nil, withCounts: Bool? = nil) async throws -> [DiscordPartialGuild]
```

Lists one page of the bot's guilds. Discord defaults to 200 entries.

Pass guild IDs as pagination bounds and choose a limit in 1...200. For
large-bot sharding, query each partition in `0..<max_concurrency` separately.
This shard index is not the Gateway connection's shard ID.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/currentuserguilds%28before%3Aafter%3Alimit%3Ashard%3Awithcounts%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildEndpoints.swift#L15)

## DiscordRESTClient.guild(_:withCounts:)

```swift
func guild(_ id: GuildID, withCounts: Bool? = nil) async throws -> DiscordGuild
```

Fetches a full guild snapshot. Request approximate counts with `withCounts: true`.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/guild%28_%3Awithcounts%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildEndpoints.swift#L5)

## DiscordRESTClient.guildOnboarding(_:)

```swift
func guildOnboarding(_ id: GuildID) async throws -> DiscordGuildOnboarding
```

Fetches the guild's onboarding configuration.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/guildonboarding%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildEndpoints.swift#L89)

## DiscordRESTClient.guildPreview(_:)

```swift
func guildPreview(_ id: GuildID) async throws -> DiscordGuildPreview
```

Fetches a guild preview. Outside the bot's guilds, the guild must be discoverable.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/guildpreview%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildEndpoints.swift#L56)

## DiscordRESTClient.guildVanityURL(_:)

```swift
func guildVanityURL(_ id: GuildID) async throws -> DiscordGuildVanityURL
```

Fetches the vanity invite code and its use count. Requires Manage Guild.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/guildvanityurl%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildEndpoints.swift#L79)

## DiscordRESTClient.guildWelcomeScreen(_:)

```swift
func guildWelcomeScreen(_ id: GuildID) async throws -> DiscordGuildWelcomeScreen
```

Fetches the welcome screen. Requires Manage Guild if the screen is disabled.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/guildwelcomescreen%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildEndpoints.swift#L84)

## DiscordRESTClient.guildWidget(_:)

```swift
func guildWidget(_ id: GuildID) async throws -> DiscordGuildWidget
```

Fetches the enabled public widget. Discord may generate an invite for its configured channel.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/guildwidget%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildEndpoints.swift#L66)

## DiscordRESTClient.guildWidgetImage(_:style:)

```swift
func guildWidgetImage(_ id: GuildID, style: DiscordGuildWidgetImageStyle? = nil) async throws -> Data
```

Fetches the widget as PNG data. Discord defaults to the shield style.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/guildwidgetimage%28_%3Astyle%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildEndpoints.swift#L71)

## DiscordRESTClient.guildWidgetSettings(_:)

```swift
func guildWidgetSettings(_ id: GuildID) async throws -> DiscordGuildWidgetSettings
```

Fetches widget settings. Requires Manage Guild.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/guildwidgetsettings%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildEndpoints.swift#L61)

## DiscordRESTClient.leaveGuild(_:)

```swift
func leaveGuild(_ id: GuildID) async throws
```

Removes the authenticated bot from the guild.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/leaveguild%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildEndpoints.swift#L50)

## DiscordRESTClient.modifyGuild(_:with:auditLogReason:)

```swift
func modifyGuild(_ id: GuildID, with edit: DiscordGuildEdit, auditLogReason: String? = nil) async throws -> DiscordGuild
```

Changes guild settings and returns the updated guild.

Requires Manage Guild. Some feature changes, including Community and
Discoverable, require Administrator. Discord checks these permissions.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/modifyguild%28_%3Awith%3Aauditlogreason%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildEndpoints.swift#L40)
