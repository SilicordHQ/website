# DiscordRESTClient: DiscordGuildRoleEndpoints

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/)

## DiscordRESTClient.createGuildRole(in:with:auditLogReason:)

```swift
func createGuildRole(in guild: GuildID, with settings: DiscordGuildRoleSettings = .init(), auditLogReason: String? = nil) async throws -> DiscordRole
```

Creates a new role. Requires Manage Roles; a bot can only grant permissions it has.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/createguildrole%28in%3Awith%3Aauditlogreason%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRoleEndpoints.swift#L13)

## DiscordRESTClient.deleteGuildRole(_:in:auditLogReason:)

```swift
func deleteGuildRole(_ role: RoleID, in guild: GuildID, auditLogReason: String? = nil) async throws
```

Permanently deletes a role and removes its assignments. Requires Manage Roles and authority over the role.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/deleteguildrole%28_%3Ain%3Aauditlogreason%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRoleEndpoints.swift#L48)

## DiscordRESTClient.guildRole(_:in:)

```swift
func guildRole(_ role: RoleID, in guild: GuildID) async throws -> DiscordRole
```

Fetches one role in the guild.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/guildrole%28_%3Ain%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRoleEndpoints.swift#L8)

## DiscordRESTClient.guildRoles(_:)

```swift
func guildRoles(_ guild: GuildID) async throws -> [DiscordRole]
```

Lists the guild's roles, including @everyone.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/guildroles%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRoleEndpoints.swift#L3)

## DiscordRESTClient.modifyGuildRole(_:in:with:auditLogReason:)

```swift
func modifyGuildRole(_ role: RoleID, in guild: GuildID, with settings: DiscordGuildRoleSettings, auditLogReason: String? = nil) async throws -> DiscordRole
```

Edits a role, which can change permissions for all members who hold it.

Requires Manage Roles. Discord checks hierarchy, managed roles, and which permissions the bot can grant.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/modifyguildrole%28_%3Ain%3Awith%3Aauditlogreason%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRoleEndpoints.swift#L26)

## DiscordRESTClient.modifyGuildRolePositions(in:with:auditLogReason:)

```swift
func modifyGuildRolePositions(in guild: GuildID, with edits: [DiscordGuildRolePositionEdit], auditLogReason: String? = nil) async throws -> [DiscordRole]
```

Reorders roles below the bot's highest role and returns the guild's roles.
Requires Manage Roles. This does not wait for the corresponding Gateway events.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/modifyguildrolepositions%28in%3Awith%3Aauditlogreason%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRoleEndpoints.swift#L38)
