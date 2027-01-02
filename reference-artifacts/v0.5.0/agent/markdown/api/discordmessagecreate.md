# DiscordMessageCreate

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordmessagecreate/)

## DiscordMessageCreate

```swift
struct DiscordMessageCreate
```

A JSON request to create a message with text, rich embeds, or both.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessagecreate/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessageRequests.swift#L120)

## DiscordMessageCreate.allowedMentions

```swift
let allowedMentions: Set<DiscordMentionType>
```

Mention categories Discord may parse. An empty set disables all parsing.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessagecreate/allowedmentions/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessageRequests.swift#L126)

## DiscordMessageCreate.content

```swift
let content: String?
```

Optional text of at most 2,000 Unicode scalars. Omit for an embed-only message.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessagecreate/content/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessageRequests.swift#L122)

## DiscordMessageCreate.embeds

```swift
let embeds: [DiscordOutboundEmbed]
```

Rich embeds to display, subject to Discord's per-message limits. An empty array is omitted.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessagecreate/embeds/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessageRequests.swift#L124)

## DiscordMessageCreate.encode(to:)

```swift
func encode(to encoder: any Encoder) throws
```

Validates and encodes the supplied fields using Discord's JSON create format.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessagecreate/encode%28to%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessageRequests.swift#L136)

## DiscordMessageCreate.init(content:embeds:allowedMentions:)

```swift
init(content: String? = nil, embeds: [DiscordOutboundEmbed] = [], allowedMentions: Set<DiscordMentionType> = [])
```

Supplies the message text and embeds. Mention parsing is disabled by default.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessagecreate/init%28content%3Aembeds%3Aallowedmentions%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessageRequests.swift#L129)
