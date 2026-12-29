# DiscordMessageRequestError

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordmessagerequesterror/)

## DiscordMessageRequestError

```swift
enum DiscordMessageRequestError
```

A local validation failure for a message operation.

[DocC](/reference/v0.4.0/documentation/silicord/discordmessagerequesterror/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordMessageRequests.swift#L115)

## DiscordMessageRequestError.duplicateMessageIDs

```swift
case duplicateMessageIDs
```

A bulk deletion must not repeat any message ID.

[DocC](/reference/v0.4.0/documentation/silicord/discordmessagerequesterror/duplicatemessageids/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordMessageRequests.swift#L123)

## DiscordMessageRequestError.invalidAuditLogReason

```swift
case invalidAuditLogReason
```

An audit-log reason must contain 1...512 characters before URL encoding.

[DocC](/reference/v0.4.0/documentation/silicord/discordmessagerequesterror/invalidauditlogreason/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordMessageRequests.swift#L127)

## DiscordMessageRequestError.invalidBulkDeleteCount

```swift
case invalidBulkDeleteCount
```

A bulk deletion must contain 2...100 message IDs.

[DocC](/reference/v0.4.0/documentation/silicord/discordmessagerequesterror/invalidbulkdeletecount/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordMessageRequests.swift#L121)

## DiscordMessageRequestError.invalidMessageLimit

```swift
case invalidMessageLimit
```

A message page limit must be in 1...100.

[DocC](/reference/v0.4.0/documentation/silicord/discordmessagerequesterror/invalidmessagelimit/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordMessageRequests.swift#L117)

## DiscordMessageRequestError.invalidPinLimit

```swift
case invalidPinLimit
```

A pin page limit must be in 1...50.

[DocC](/reference/v0.4.0/documentation/silicord/discordmessagerequesterror/invalidpinlimit/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordMessageRequests.swift#L119)

## DiscordMessageRequestError.messageTooOld

```swift
case messageTooOld
```

A message was created more than two weeks before the local time.

[DocC](/reference/v0.4.0/documentation/silicord/discordmessagerequesterror/messagetooold/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordMessageRequests.swift#L125)
