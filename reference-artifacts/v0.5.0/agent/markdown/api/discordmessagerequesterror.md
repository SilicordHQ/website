# DiscordMessageRequestError

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordmessagerequesterror/)

## DiscordMessageRequestError

```swift
enum DiscordMessageRequestError
```

A local validation failure for a message operation.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessagerequesterror/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessageRequests.swift#L181)

## DiscordMessageRequestError.duplicateMessageIDs

```swift
case duplicateMessageIDs
```

A bulk deletion must not repeat any message ID.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessagerequesterror/duplicatemessageids/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessageRequests.swift#L189)

## DiscordMessageRequestError.invalidAuditLogReason

```swift
case invalidAuditLogReason
```

An audit-log reason must contain 1...512 characters before URL encoding.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessagerequesterror/invalidauditlogreason/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessageRequests.swift#L193)

## DiscordMessageRequestError.invalidBulkDeleteCount

```swift
case invalidBulkDeleteCount
```

A bulk deletion must contain 2...100 message IDs.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessagerequesterror/invalidbulkdeletecount/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessageRequests.swift#L187)

## DiscordMessageRequestError.invalidMessageLimit

```swift
case invalidMessageLimit
```

A message page limit must be in 1...100.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessagerequesterror/invalidmessagelimit/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessageRequests.swift#L183)

## DiscordMessageRequestError.invalidPinLimit

```swift
case invalidPinLimit
```

A pin page limit must be in 1...50.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessagerequesterror/invalidpinlimit/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessageRequests.swift#L185)

## DiscordMessageRequestError.messageTooOld

```swift
case messageTooOld
```

A message was created more than two weeks before the local time.

[DocC](/reference/v0.5.0/documentation/silicord/discordmessagerequesterror/messagetooold/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordMessageRequests.swift#L191)
