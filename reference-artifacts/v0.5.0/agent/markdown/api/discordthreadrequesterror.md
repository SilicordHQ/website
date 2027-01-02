# DiscordThreadRequestError

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordthreadrequesterror/)

## DiscordThreadRequestError

```swift
enum DiscordThreadRequestError
```

Local validation failures specific to thread operations.

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadrequesterror/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadRequests.swift#L89)

## DiscordThreadRequestError.invalidArchiveLimit

```swift
case invalidArchiveLimit
```

Archived thread page limits must be in 2...100.

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadrequesterror/invalidarchivelimit/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadRequests.swift#L93)

## DiscordThreadRequestError.invalidMemberLimit

```swift
case invalidMemberLimit
```

Thread member page limits must be in 1...100.

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadrequesterror/invalidmemberlimit/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadRequests.swift#L95)

## DiscordThreadRequestError.invalidParentType

```swift
case invalidParentType
```

The supplied parent channel type does not support this creation operation.

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadrequesterror/invalidparenttype/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadRequests.swift#L91)

## DiscordThreadRequestError.memberPaginationRequiresExpansion

```swift
case memberPaginationRequiresExpansion
```

Discord v10 does not paginate members unless guild member expansion is enabled.

[DocC](/reference/v0.5.0/documentation/silicord/discordthreadrequesterror/memberpaginationrequiresexpansion/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordThreadRequests.swift#L97)
