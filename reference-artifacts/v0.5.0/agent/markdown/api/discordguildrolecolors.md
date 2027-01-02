# DiscordGuildRoleColors

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordguildrolecolors/)

## DiscordGuildRoleColors

```swift
struct DiscordGuildRoleColors
```

RGB settings for a solid, gradient, or holographic role color.

Non-null secondary and tertiary colors require the Enhanced Role Colors guild feature.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildrolecolors/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRoleRequests.swift#L56)

## DiscordGuildRoleColors.encode(to:)

```swift
func encode(to encoder: any Encoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildrolecolors/encode%28to%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRoleRequests.swift#L78)

## DiscordGuildRoleColors.init(primary:secondary:tertiary:)

```swift
init(primary: DiscordGuildField<Int> = .omitted, secondary: DiscordGuildField<Int> = .omitted, tertiary: DiscordGuildField<Int> = .omitted)
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildrolecolors/init%28primary%3Asecondary%3Atertiary%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRoleRequests.swift#L62)

## DiscordGuildRoleColors.primary

```swift
var primary: DiscordGuildField<Int>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildrolecolors/primary/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRoleRequests.swift#L57)

## DiscordGuildRoleColors.secondary

```swift
var secondary: DiscordGuildField<Int>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildrolecolors/secondary/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRoleRequests.swift#L58)

## DiscordGuildRoleColors.tertiary

```swift
var tertiary: DiscordGuildField<Int>
```

Discord's holographic palette uses primary 11127295, secondary 16759788, and tertiary 16761760.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildrolecolors/tertiary/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRoleRequests.swift#L60)
