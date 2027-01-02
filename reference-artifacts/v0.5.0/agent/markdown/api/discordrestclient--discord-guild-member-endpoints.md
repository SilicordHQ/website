# DiscordRESTClient: DiscordGuildMemberEndpoints

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/)

## DiscordRESTClient.addGuildMemberRole(_:to:in:auditLogReason:)

```swift
func addGuildMemberRole(_ role: RoleID, to user: UserID, in guild: GuildID, auditLogReason: String? = nil) async throws
```

Assigns one role to a member. Requires Manage Roles and authority over the role.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/addguildmemberrole%28_%3Ato%3Ain%3Aauditlogreason%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMemberEndpoints.swift#L53)

## DiscordRESTClient.guildMember(_:in:)

```swift
func guildMember(_ user: UserID, in guild: GuildID) async throws -> DiscordGuildMember
```

Fetches one guild member. To fetch the bot's own membership, pass its user ID.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/guildmember%28_%3Ain%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMemberEndpoints.swift#L5)

## DiscordRESTClient.guildMembers(in:after:limit:)

```swift
func guildMembers(in guild: GuildID, after: UserID? = nil, limit: Int? = nil) async throws -> [DiscordGuildMember]
```

Lists one page of members. Pass the highest user ID in the last page as `after`.

Discord defaults to a limit of 1 and a cursor of 0. A limit must be in 1...1000.
The application must have access to the privileged Guild Members intent,
regardless of the intents passed when identifying a Gateway connection.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/guildmembers%28in%3Aafter%3Alimit%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMemberEndpoints.swift#L14)

## DiscordRESTClient.modifyGuildMember(_:in:with:auditLogReason:)

```swift
@discardableResult func modifyGuildMember(_ user: UserID, in guild: GuildID, with edit: DiscordGuildMemberEdit, auditLogReason: String? = nil) async throws -> DiscordGuildMember?
```

Changes a member's settings, including real changes to role assignments and timeouts.

Discord rejects timeouts on the guild owner and members with Administrator.
A 204 response returns nil. Success does not wait for Gateway delivery.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/modifyguildmember%28_%3Ain%3Awith%3Aauditlogreason%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMemberEndpoints.swift#L41)

## DiscordRESTClient.removeGuildMember(_:from:auditLogReason:)

```swift
func removeGuildMember(_ user: UserID, from guild: GuildID, auditLogReason: String? = nil) async throws
```

Kicks a member from the guild. Requires Kick Members and authority over the target.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/removeguildmember%28_%3Afrom%3Aauditlogreason%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMemberEndpoints.swift#L67)

## DiscordRESTClient.removeGuildMemberRole(_:from:in:auditLogReason:)

```swift
func removeGuildMemberRole(_ role: RoleID, from user: UserID, in guild: GuildID, auditLogReason: String? = nil) async throws
```

Removes one role from a member. Requires Manage Roles and authority over the role.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/removeguildmemberrole%28_%3Afrom%3Ain%3Aauditlogreason%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMemberEndpoints.swift#L60)

## DiscordRESTClient.searchGuildMembers(in:query:limit:)

```swift
func searchGuildMembers(in guild: GuildID, query: String, limit: Int? = nil) async throws -> [DiscordGuildMember]
```

Finds members whose username or nickname starts with the query. Discord defaults to a limit of 1.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/searchguildmembers%28in%3Aquery%3Alimit%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMemberEndpoints.swift#L25)
