# DiscordMessageContentError

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordmessagecontenterror/)

## DiscordMessageContentError

```swift
enum DiscordMessageContentError
```

Message text failed local validation.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessagecontenterror/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTEndpoints.swift#L14)

## DiscordMessageContentError.empty

```swift
case empty
```

A create request contained neither nonempty text nor embeds.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessagecontenterror/empty/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTEndpoints.swift#L16)

## DiscordMessageContentError.tooLong

```swift
case tooLong
```

Message text may contain at most 2,000 Unicode scalars.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessagecontenterror/toolong/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTEndpoints.swift#L18)
