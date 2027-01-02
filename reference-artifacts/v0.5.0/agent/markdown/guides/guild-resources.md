# Guild resources and threads

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

These operations use the bot's `DiscordRESTClient` and do not need a Gateway connection. See the [versioned API reference](/reference/v0.5.0/markdown/index.md) for exact arguments, [Discord Guild](https://docs.discord.com/developers/resources/guild) and [Channel](https://docs.discord.com/developers/resources/channel) for endpoint restrictions, and [Discord permissions](https://docs.discord.com/developers/topics/permissions) for channel overwrites and role hierarchy. Validation in Silicord does not grant permissions or check the server's current state.

## Guilds and channels

- Use `guild(_:withCounts:)` for a snapshot; optional counts are approximate. `currentUserGuilds` returns one page (up to 200). Use guild IDs as pagination bounds. `modifyGuild` requires Manage Guild; some feature changes also require Administrator. `leaveGuild` removes the bot.
- Read previews, widget settings, public widget JSON or PNG, vanity URL usage, welcome screens, and onboarding through the guild helpers. Visibility, enabled features, and permissions differ: for example, widget settings and vanity usage require Manage Guild, and a disabled public widget may not be available.
- `channel(_:)` keeps its existing shared fields and numeric type and now exposes typed details. `guildChannels(_:)` lists visible guild channels, not threads. Create, edit, reorder, or delete non-thread channels with Manage Channels. Moves require access to the destination; syncing overwrites additionally requires Manage Roles. Deleting a category detaches its children rather than deleting them.
- Use `setChannelPermissionOverwrite` or `deleteChannelPermissionOverwrite` for one role or member target. Manage Roles and Discord's limits on which bits the bot can change apply. Threads inherit parent overwrites. Keep `DiscordPermissions` values exact; do not round-trip them through floating point.

To read a snapshot and channel IDs, call this helper with an authenticated REST client and an accessible guild. This does not mutate resources.

```swift
import Silicord

func readGuild(
    rest: DiscordRESTClient, guildID: GuildID
) async throws -> (guild: DiscordGuild, channelIDs: [ChannelID]) {
    let guild = try await rest.guild(guildID, withCounts: true)
    let channels = try await rest.guildChannels(guildID)
    return (guild, channels.map(\.id))
}
```

## Members and roles

- Fetch a member by user and guild ID, search by username or nickname prefix, or page with `guildMembers`. Listing requires application access to privileged Guild Members independently of Gateway Identify. Pass the highest user ID from the previous page as `after` (limit 1 to 1000).
- `modifyGuildMember` edits fields such as nickname, roles, or timeout. Permissions depend on the fields, including Manage Nicknames, Manage Roles, or Moderate Members. The guild owner and members with Administrator cannot be timed out. A successful HTTP 204 returns nil; a response that should contain a member must decode one. Partial member data and unknown flag bits are preserved where the model supports them.
- Use `addGuildMemberRole` and `removeGuildMemberRole` for a single assignment rather than replacing the whole role list. Manage Roles and hierarchy apply. `removeGuildMember` kicks a member and requires Kick Members and authority over the target.
- List and fetch roles with `guildRoles` and `guildRole`; create, modify, reorder, and delete with the typed role helpers. Writes require Manage Roles. Discord enforces hierarchy, managed-role restrictions, and which permission bits the bot can grant. Deleting a role removes its assignments.
- For patches, distinguish omitted values, explicit nulls where supported, and supplied values. An empty role array in a member edit is not omission. Successful writes do not wait for the matching Gateway event.

## Threads and forum posts

- The two `startThread` overloads start threads from a message or without a source message. Message-backed threads use the message ID as the thread ID. Creation requires Create Public Threads or Create Private Threads according to kind. Use `modifyThreadChannel` for thread edits. Manage Threads is normally needed; an unlocked thread can be unarchived with Send Messages in Threads. Deleting a thread requires Manage Threads.
- `createForumPost` starts a public thread with a plain-text initial message and mention parsing disabled by default, in a forum or media channel. Discord requires Send Messages and enforces tag rules. This helper does not upload files or support rich starter content.
- `activeGuildThreads` returns visible active threads. Public and private archive lists use the last thread's exact `metadata.archiveCursor` as `before`; the joined-private list instead uses the last thread ID. Follow `hasMore` and preserve the cursor unchanged. Archives require Read Message History; listing all private archives also requires Manage Threads.
- Join or leave an unarchived thread as the bot. Adding another user requires the ability to send messages in the thread and applicable private invitation rules. Removing another user requires Manage Threads or being the private thread's creator.
- Fetch a single membership or list thread memberships. Application access to privileged Guild Members governs the list, independently of Gateway Identify. Use `withMember: true` for guild profile expansion and v10 pagination (limit 1 to 100, next `after` is the highest returned user ID). Without expansion omit the pagination arguments.

A cancelled or failed request may already have reached Discord. Reconcile an ambiguous write before retrying it. A partial or missing [Gateway dispatch](/reference/v0.5.0/markdown/guides/gateway.md#guild-resource-dispatches) does not prove the write failed. See [the release evidence](/reference/v0.5.0/markdown/guides/verification.md#v040-release-evidence) for what was checked live.
