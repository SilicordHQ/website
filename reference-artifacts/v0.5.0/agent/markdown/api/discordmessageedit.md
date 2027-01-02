# DiscordMessageEdit

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordmessageedit/)

## DiscordMessageEdit

```swift
struct DiscordMessageEdit
```

A JSON message edit for text and existing attachments.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessageedit/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessageRequests.swift#L42)

## DiscordMessageEdit.allowedMentions

```swift
let allowedMentions: DiscordMessageEditField<Set<DiscordMentionType>>
```

Mention categories Discord may parse. An empty set disables all parsing.

Use omission or null only if you intend to defer to Discord's defaults.
Discord does not inherit the mention policy used to create the message.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessageedit/allowedmentions/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessageRequests.swift#L49)

## DiscordMessageEdit.content

```swift
let content: DiscordMessageEditField<String>
```

Text to replace or clear. Omission leaves the text unchanged.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessageedit/content/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessageRequests.swift#L44)

## DiscordMessageEdit.encode(to:)

```swift
func encode(to encoder: any Encoder) throws
```

Encodes the supplied fields using Discord's JSON edit format.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessageedit/encode%28to%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessageRequests.swift#L76)

## DiscordMessageEdit.init(content:allowedMentions:retainedAttachments:)

```swift
init(content: DiscordMessageEditField<String> = .omitted, allowedMentions: DiscordMessageEditField<Set<DiscordMentionType>> = .value([]), retainedAttachments: DiscordMessageEditField<[AttachmentID]> = .omitted)
```

Creates an edit that leaves text and attachments unchanged unless supplied.
Mention parsing is disabled by default.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessageedit/init%28content%3Aallowedmentions%3Aretainedattachments%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessageRequests.swift#L56)

## DiscordMessageEdit.retainedAttachments

```swift
let retainedAttachments: DiscordMessageEditField<[AttachmentID]>
```

The complete list of attachment IDs to retain. Omit to leave attachments
unchanged; send an empty array to explicitly remove them all.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessageedit/retainedattachments/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessageRequests.swift#L52)
