# DiscordRESTClient: DiscordReactionEndpoints

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/)

## DiscordRESTClient.createReaction(_:to:in:)

```swift
func createReaction(_ emoji: DiscordReactionEmoji, to message: MessageID, in channel: ChannelID) async throws
```

Adds the current bot's reaction to a message.

Discord requires Read Message History, and Add Reactions if the emoji is not already present.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/createreaction%28_%3Ato%3Ain%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordReactionEndpoints.swift#L7)

## DiscordRESTClient.deleteAllReactions(for:from:in:)

```swift
func deleteAllReactions(for emoji: DiscordReactionEmoji, from message: MessageID, in channel: ChannelID) async throws
```

Removes every reaction for the given emoji. Discord enforces Manage Messages.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/deleteallreactions%28for%3Afrom%3Ain%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordReactionEndpoints.swift#L54)

## DiscordRESTClient.deleteAllReactions(from:in:)

```swift
func deleteAllReactions(from message: MessageID, in channel: ChannelID) async throws
```

Removes every reaction from the message. Discord enforces Manage Messages.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/deleteallreactions%28from%3Ain%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordReactionEndpoints.swift#L48)

## DiscordRESTClient.deleteOwnReaction(_:from:in:)

```swift
func deleteOwnReaction(_ emoji: DiscordReactionEmoji, from message: MessageID, in channel: ChannelID) async throws
```

Removes the current bot's reaction from a message.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/deleteownreaction%28_%3Afrom%3Ain%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordReactionEndpoints.swift#L13)

## DiscordRESTClient.deleteUserReaction(_:by:from:in:)

```swift
func deleteUserReaction(_ emoji: DiscordReactionEmoji, by user: UserID, from message: MessageID, in channel: ChannelID) async throws
```

Removes the specified user's reaction. Discord enforces Manage Messages.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/deleteuserreaction%28_%3Aby%3Afrom%3Ain%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordReactionEndpoints.swift#L21)

## DiscordRESTClient.reactionUsers(for:on:in:type:after:limit:)

```swift
func reactionUsers(for emoji: DiscordReactionEmoji, on message: MessageID, in channel: ChannelID, type: DiscordReactionType? = nil, after: UserID? = nil, limit: Int? = nil) async throws -> [DiscordUser]
```

Lists one page of users who reacted with the given emoji and reaction type.

Pass the last user's ID as `after` to fetch the next page.
Discord defaults to 25 users who reacted normally.

[DocC](/reference/v0.5.0/documentation/silicord/discordrestclient/reactionusers%28for%3Aon%3Ain%3Atype%3Aafter%3Alimit%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordReactionEndpoints.swift#L32)
