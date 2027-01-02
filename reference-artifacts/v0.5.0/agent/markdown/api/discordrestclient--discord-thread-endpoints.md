# DiscordRESTClient: DiscordThreadEndpoints

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/)

## DiscordRESTClient.activeGuildThreads(in:)

```swift
func activeGuildThreads(in guild: GuildID) async throws -> DiscordActiveThreadList
```

Lists all active threads in the guild that the bot can access.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/activeguildthreads%28in%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadEndpoints.swift#L58)

## DiscordRESTClient.addThreadMember(_:to:)

```swift
func addThreadMember(_ user: UserID, to thread: ChannelID) async throws
```

Adds another user to an unarchived thread.

Requires the ability to send messages in the thread. Private-thread
invitation rules apply. An existing membership also succeeds.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/addthreadmember%28_%3Ato%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadEndpoints.swift#L117)

## DiscordRESTClient.createForumPost(in:with:parentType:auditLogReason:)

```swift
func createForumPost(in parent: ChannelID, with create: DiscordForumPostCreate, parentType: DiscordChannelType? = nil, auditLogReason: String? = nil) async throws -> DiscordForumPost
```

Creates a public thread with its initial plain-text message in a forum or
media channel. Requires Send Messages, not Create Public Threads.

Pass a known parent type to validate it locally. Discord checks whether
the supplied tags are allowed and whether at least one is required.
This API sends JSON only and cannot upload media or other files.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/createforumpost%28in%3Awith%3Aparenttype%3Aauditlogreason%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadEndpoints.swift#L45)

## DiscordRESTClient.joinedPrivateArchivedThreads(in:before:limit:)

```swift
func joinedPrivateArchivedThreads(in parent: ChannelID, before: ChannelID? = nil, limit: Int? = nil) async throws -> DiscordArchivedThreadPage
```

Lists private archives the bot has joined, in descending thread ID order.

Requires Read Message History. If more results are available, use the
last thread's ID as `before`. Limits are 2...100.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/joinedprivatearchivedthreads%28in%3Abefore%3Alimit%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadEndpoints.swift#L92)

## DiscordRESTClient.joinThread(_:)

```swift
func joinThread(_ thread: ChannelID) async throws
```

Joins a visible, unarchived thread as the bot.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/jointhread%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadEndpoints.swift#L104)

## DiscordRESTClient.leaveThread(_:)

```swift
func leaveThread(_ thread: ChannelID) async throws
```

Leaves an unarchived thread as the bot.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/leavethread%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadEndpoints.swift#L109)

## DiscordRESTClient.privateArchivedThreads(in:before:limit:)

```swift
func privateArchivedThreads(in parent: ChannelID, before: DiscordThreadArchiveCursor? = nil, limit: Int? = nil) async throws -> DiscordArchivedThreadPage
```

Lists private archives in descending archive timestamp order.

Requires Read Message History and Manage Threads. If more results are
available, use the last thread's `metadata.archiveCursor` as `before`.
Limits are 2...100.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/privatearchivedthreads%28in%3Abefore%3Alimit%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadEndpoints.swift#L80)

## DiscordRESTClient.publicArchivedThreads(in:before:limit:)

```swift
func publicArchivedThreads(in parent: ChannelID, before: DiscordThreadArchiveCursor? = nil, limit: Int? = nil) async throws -> DiscordArchivedThreadPage
```

Lists public archives in descending archive timestamp order.

Requires Read Message History. If more results are available, use the
last thread's `metadata.archiveCursor` as `before`. Limits are 2...100.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/publicarchivedthreads%28in%3Abefore%3Alimit%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadEndpoints.swift#L67)

## DiscordRESTClient.removeThreadMember(_:from:)

```swift
func removeThreadMember(_ user: UserID, from thread: ChannelID) async throws
```

Removes another user from an unarchived thread. Requires Manage Threads
or that the bot created the private thread.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/removethreadmember%28_%3Afrom%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadEndpoints.swift#L123)

## DiscordRESTClient.startThread(from:in:with:parentType:auditLogReason:)

```swift
func startThread(from message: MessageID, in parent: ChannelID, with create: DiscordThreadCreate, parentType: DiscordChannelType? = nil, auditLogReason: String? = nil) async throws -> DiscordChannel
```

Starts a public thread from a guild text message or an announcement
thread from an announcement message. Requires Create Public Threads.

Discord uses the source message ID as the thread ID. Pass a known
parent type to validate it locally without fetching the channel.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/startthread%28from%3Ain%3Awith%3Aparenttype%3Aauditlogreason%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadEndpoints.swift#L9)

## DiscordRESTClient.startThread(in:kind:with:parentType:auditLogReason:)

```swift
func startThread(in parent: ChannelID, kind: DiscordStandaloneThreadKind, with create: DiscordThreadCreate, parentType: DiscordChannelType? = nil, auditLogReason: String? = nil) async throws -> DiscordChannel
```

Starts a thread without a source message. Requires Create Public Threads
for public or announcement threads, or Create Private Threads for private threads.

The kind is sent explicitly. If the parent type is known, supply it to
reject incompatible types without fetching the channel.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/startthread%28in%3Akind%3Awith%3Aparenttype%3Aauditlogreason%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadEndpoints.swift#L26)

## DiscordRESTClient.threadMember(_:in:withMember:)

```swift
func threadMember(_ user: UserID, in thread: ChannelID, withMember: Bool = false) async throws -> DiscordThreadMember
```

Fetches a user's thread membership. Discord returns a 404 for a nonmember.
Set `withMember` to request their guild member profile.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/threadmember%28_%3Ain%3Awithmember%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadEndpoints.swift#L129)

## DiscordRESTClient.threadMembers(in:withMember:after:limit:)

```swift
func threadMembers(in thread: ChannelID, withMember: Bool = false, after: UserID? = nil, limit: Int? = nil) async throws -> [DiscordThreadMember]
```

Lists thread memberships. Discord restricts access according to the
application's privileged Guild Members intent, independently of Gateway Identify.

In Discord v10, `withMember` expands the guild profile and enables
pagination. Limits are 1...100 (default 100). To continue, pass the
highest user ID in the previous page as `after`. Without expansion,
omit both pagination arguments.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/threadmembers%28in%3Awithmember%3Aafter%3Alimit%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadEndpoints.swift#L144)
