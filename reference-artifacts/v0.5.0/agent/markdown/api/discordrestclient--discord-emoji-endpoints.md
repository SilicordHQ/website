# DiscordRESTClient: DiscordEmojiEndpoints

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/)

## DiscordRESTClient.applicationEmoji(_:in:)

```swift
func applicationEmoji(_ id: EmojiID, in application: ApplicationID) async throws -> DiscordCustomEmoji
```

Fetches a custom emoji owned by the application.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/applicationemoji%28_%3Ain%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmojiEndpoints.swift#L50)

## DiscordRESTClient.applicationEmojis(in:)

```swift
func applicationEmojis(in application: ApplicationID) async throws -> [DiscordCustomEmoji]
```

Lists the custom emojis owned by the application.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/applicationemojis%28in%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmojiEndpoints.swift#L42)

## DiscordRESTClient.createApplicationEmoji(named:image:in:)

```swift
func createApplicationEmoji(named name: String, image: DiscordEmojiImage, in application: ApplicationID) async throws -> DiscordCustomEmoji
```

Uploads a custom emoji that only the owning application may use.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/createapplicationemoji%28named%3Aimage%3Ain%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmojiEndpoints.swift#L55)

## DiscordRESTClient.createGuildEmoji(named:image:in:roles:auditLogReason:)

```swift
func createGuildEmoji(named name: String, image: DiscordEmojiImage, in guild: GuildID, roles: [RoleID] = [], auditLogReason: String? = nil) async throws -> DiscordCustomEmoji
```

Uploads a guild emoji. An empty role list permits use without role restrictions.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/createguildemoji%28named%3Aimage%3Ain%3Aroles%3Aauditlogreason%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmojiEndpoints.swift#L13)

## DiscordRESTClient.deleteApplicationEmoji(_:in:)

```swift
func deleteApplicationEmoji(_ id: EmojiID, in application: ApplicationID) async throws
```

Deletes a custom emoji owned by the application.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/deleteapplicationemoji%28_%3Ain%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmojiEndpoints.swift#L77)

## DiscordRESTClient.deleteGuildEmoji(_:in:auditLogReason:)

```swift
func deleteGuildEmoji(_ id: EmojiID, in guild: GuildID, auditLogReason: String? = nil) async throws
```

Deletes a guild emoji, optionally recording an audit-log reason.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/deleteguildemoji%28_%3Ain%3Aauditlogreason%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmojiEndpoints.swift#L37)

## DiscordRESTClient.guildEmoji(_:in:)

```swift
func guildEmoji(_ id: EmojiID, in guild: GuildID) async throws -> DiscordCustomEmoji
```

Fetches a guild emoji. Discord may withhold creator details depending on permissions.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/guildemoji%28_%3Ain%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmojiEndpoints.swift#L8)

## DiscordRESTClient.guildEmojis(in:)

```swift
func guildEmojis(in guild: GuildID) async throws -> [DiscordCustomEmoji]
```

Lists the custom emojis owned by a guild.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/guildemojis%28in%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmojiEndpoints.swift#L3)

## DiscordRESTClient.modifyApplicationEmoji(_:in:name:)

```swift
func modifyApplicationEmoji(_ id: EmojiID, in application: ApplicationID, name: String) async throws -> DiscordCustomEmoji
```

Renames an application emoji. Application emojis do not support role restrictions.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/modifyapplicationemoji%28_%3Ain%3Aname%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmojiEndpoints.swift#L66)

## DiscordRESTClient.modifyGuildEmoji(_:in:name:roles:auditLogReason:)

```swift
func modifyGuildEmoji(_ id: EmojiID, in guild: GuildID, name: String? = nil, roles: DiscordGuildEmojiRoles? = nil, auditLogReason: String? = nil) async throws -> DiscordCustomEmoji
```

Updates a guild emoji. A nil argument omits that field; `.null` sends a null role list.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/modifyguildemoji%28_%3Ain%3Aname%3Aroles%3Aauditlogreason%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordEmojiEndpoints.swift#L25)
