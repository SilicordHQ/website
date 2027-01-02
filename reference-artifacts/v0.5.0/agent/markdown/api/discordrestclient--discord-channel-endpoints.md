# DiscordRESTClient: DiscordChannelEndpoints

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/)

## DiscordRESTClient.channel(_:)

```swift
func channel(_ id: ChannelID) async throws -> DiscordChannel
```

Fetches a channel and its typed details by ID.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/channel%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannelEndpoints.swift#L3)

## DiscordRESTClient.createGuildChannel(in:with:auditLogReason:)

```swift
func createGuildChannel(in guild: GuildID, with create: DiscordGuildChannelCreate, auditLogReason: String? = nil) async throws -> DiscordChannel
```

Creates a non-thread guild channel. Requires Manage Channels.

When creating overwrites, the bot can only allow or deny permissions it has
in the guild. Setting Manage Roles in an overwrite requires Administrator.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/createguildchannel%28in%3Awith%3Aauditlogreason%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannelEndpoints.swift#L16)

## DiscordRESTClient.deleteChannel(_:auditLogReason:)

```swift
@discardableResult func deleteChannel(_ id: ChannelID, auditLogReason: String? = nil) async throws -> DiscordChannel
```

Permanently deletes a guild channel or thread, or closes a direct message.

Deleting a category detaches its child channels instead of deleting them.
Requires Manage Channels in a guild or Manage Threads for a thread.
Discord returns the deleted or closed channel. A transport failure or
cancellation after sending does not prove the deletion did not happen.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/deletechannel%28_%3Aauditlogreason%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannelEndpoints.swift#L65)

## DiscordRESTClient.deleteChannelPermissionOverwrite(for:in:auditLogReason:)

```swift
func deleteChannelPermissionOverwrite(for target: DiscordChannelOverwriteTarget, in channel: ChannelID, auditLogReason: String? = nil) async throws
```

Deletes one guild channel permission overwrite. Requires Manage Roles.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/deletechannelpermissionoverwrite%28for%3Ain%3Aauditlogreason%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannelEndpoints.swift#L103)

## DiscordRESTClient.guildChannels(_:)

```swift
func guildChannels(_ guild: GuildID) async throws -> [DiscordChannel]
```

Lists guild channels visible to the bot. Discord does not include threads.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/guildchannels%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannelEndpoints.swift#L8)

## DiscordRESTClient.modifyChannel(_:with:currentType:auditLogReason:)

```swift
func modifyChannel(_ id: ChannelID, with edit: DiscordGuildChannelEdit, currentType: DiscordChannelType? = nil, auditLogReason: String? = nil) async throws -> DiscordChannel
```

Changes a non-thread guild channel. Requires Manage Channels and, when
changing permission overwrites, Manage Roles.

Supply the current type for type-specific range checks without a REST lookup.
Discord checks permissions, feature requirements, and field applicability.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/modifychannel%28_%3Awith%3Acurrenttype%3Aauditlogreason%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannelEndpoints.swift#L31)

## DiscordRESTClient.modifyGuildChannelPositions(in:with:auditLogReason:)

```swift
func modifyGuildChannelPositions(in guild: GuildID, with edits: [DiscordGuildChannelPositionEdit], auditLogReason: String? = nil) async throws
```

Reorders guild channels and optionally moves one to or from a category.

Discord checks Manage Channels per entry. A move requires access to the
channel and Manage Channels on the channel and destination. Syncing
overwrites additionally requires Manage Roles.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/modifyguildchannelpositions%28in%3Awith%3Aauditlogreason%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannelEndpoints.swift#L76)

## DiscordRESTClient.modifyThreadChannel(_:with:auditLogReason:)

```swift
func modifyThreadChannel(_ id: ChannelID, with edit: DiscordThreadEdit, auditLogReason: String? = nil) async throws -> DiscordChannel
```

Changes settings on an existing thread through Modify Channel.

Discord normally requires Manage Threads. Unarchiving an unlocked thread
can use Send Messages in Threads. Other edits require an active thread or
unarchiving it in the same request.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/modifythreadchannel%28_%3Awith%3Aauditlogreason%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannelEndpoints.swift#L48)

## DiscordRESTClient.setChannelPermissionOverwrite(_:in:auditLogReason:)

```swift
func setChannelPermissionOverwrite(_ overwrite: DiscordChannelOverwriteEdit, in channel: ChannelID, auditLogReason: String? = nil) async throws
```

Creates or replaces one guild channel permission overwrite.

Requires Manage Roles. Threads inherit their parent's overwrites.
Discord restricts which permission bits the bot can set or clear.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/setchannelpermissionoverwrite%28_%3Ain%3Aauditlogreason%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannelEndpoints.swift#L94)
