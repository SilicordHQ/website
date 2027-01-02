# DiscordGuildRoleRequestError

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordguildrolerequesterror/)

## DiscordGuildRoleRequestError

```swift
enum DiscordGuildRoleRequestError
```

Local validation failures for guild role settings.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildrolerequesterror/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRoleRequests.swift#L122)

## DiscordGuildRoleRequestError.invalidColor

```swift
case invalidColor
```

An RGB value must be in 0...0xFFFFFF.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildrolerequesterror/invalidcolor/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRoleRequests.swift#L128)

## DiscordGuildRoleRequestError.invalidHolographicColors

```swift
case invalidHolographicColors
```

Supplied holographic colors must match Discord's fixed palette.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildrolerequesterror/invalidholographiccolors/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRoleRequests.swift#L130)

## DiscordGuildRoleRequestError.invalidName

```swift
case invalidName
```

A role name must have 1...100 characters.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildrolerequesterror/invalidname/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRoleRequests.swift#L124)

## DiscordGuildRoleRequestError.invalidUnicodeEmoji

```swift
case invalidUnicodeEmoji
```

A Unicode icon value cannot exceed 100 characters.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildrolerequesterror/invalidunicodeemoji/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRoleRequests.swift#L126)
