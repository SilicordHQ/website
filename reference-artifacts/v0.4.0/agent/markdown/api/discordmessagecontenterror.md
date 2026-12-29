# DiscordMessageContentError

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordmessagecontenterror/)

## DiscordMessageContentError

```swift
enum DiscordMessageContentError
```

A plain-text message failed local validation.

[DocC](/reference/v0.4.0/documentation/silicord/discordmessagecontenterror/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordRESTEndpoints.swift#L14)

## DiscordMessageContentError.empty

```swift
case empty
```

Plain-text messages must contain content.

[DocC](/reference/v0.4.0/documentation/silicord/discordmessagecontenterror/empty/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordRESTEndpoints.swift#L16)

## DiscordMessageContentError.tooLong

```swift
case tooLong
```

Plain-text messages may contain at most 2,000 Unicode scalars.

[DocC](/reference/v0.4.0/documentation/silicord/discordmessagecontenterror/toolong/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordRESTEndpoints.swift#L18)
