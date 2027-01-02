# DiscordInteractionRole

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordinteractionrole/)

## DiscordInteractionRole

```swift
struct DiscordInteractionRole
```

Role information included in an interaction's resolved data.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionrole/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L92)

## DiscordInteractionRole.color

```swift
let color: Int?
```

The legacy RGB color, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionrole/color/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L114)

## DiscordInteractionRole.colors

```swift
let colors: Colors?
```

The role's colors, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionrole/colors-swift.property/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L116)

## DiscordInteractionRole.Colors

```swift
struct Colors
```

The role's primary and optional gradient colors as RGB integers.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionrole/colors-swift.struct/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L94)

## DiscordInteractionRole.Colors.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionrole/colors-swift.struct/init%28from%3A%29/)

## DiscordInteractionRole.Colors.primary

```swift
let primary: Int
```

The primary role color.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionrole/colors-swift.struct/primary/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L96)

## DiscordInteractionRole.Colors.secondary

```swift
let secondary: Int?
```

The secondary gradient color, if set.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionrole/colors-swift.struct/secondary/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L98)

## DiscordInteractionRole.Colors.tertiary

```swift
let tertiary: Int?
```

The tertiary gradient color, if set.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionrole/colors-swift.struct/tertiary/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L100)

## DiscordInteractionRole.flags

```swift
let flags: UInt64?
```

Role flag bits, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionrole/flags/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L132)

## DiscordInteractionRole.icon

```swift
let icon: String?
```

The role's icon hash, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionrole/icon/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L120)

## DiscordInteractionRole.id

```swift
let id: RoleID
```

The role's identifier.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionrole/id/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L110)

## DiscordInteractionRole.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionrole/init%28from%3A%29/)

## DiscordInteractionRole.isHoisted

```swift
let isHoisted: Bool?
```

Whether the role is shown separately in the member list, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionrole/ishoisted/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L118)

## DiscordInteractionRole.isManaged

```swift
let isManaged: Bool?
```

Whether an integration manages the role, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionrole/ismanaged/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L128)

## DiscordInteractionRole.isMentionable

```swift
let isMentionable: Bool?
```

Whether members can mention the role, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionrole/ismentionable/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L130)

## DiscordInteractionRole.name

```swift
let name: String?
```

The name, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionrole/name/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L112)

## DiscordInteractionRole.permissions

```swift
let permissions: DiscordPermissionBits?
```

The role's permissions, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionrole/permissions/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L126)

## DiscordInteractionRole.position

```swift
let position: Int?
```

The role's sorting position, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionrole/position/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L124)

## DiscordInteractionRole.tags

```swift
let tags: DiscordRole.Tags?
```

Metadata for managed or special roles, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionrole/tags/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L134)

## DiscordInteractionRole.unicodeEmoji

```swift
let unicodeEmoji: String?
```

The Unicode role icon, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionrole/unicodeemoji/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResolvedData.swift#L122)
