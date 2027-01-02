# DiscordRole

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordrole/)

## DiscordRole

```swift
struct DiscordRole
```

A role as supplied by guild REST endpoints and Gateway guild and role dispatches.

[DocC](/reference/v0.5.0/documentation/silicord/discordrole/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildContents.swift#L2)

## DiscordRole.color

```swift
let color: Int
```

The legacy RGB value. Prefer ``colors`` when available.

[DocC](/reference/v0.5.0/documentation/silicord/discordrole/color/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildContents.swift#L11)

## DiscordRole.colors

```swift
let colors: Colors?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordrole/colors-swift.property/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildContents.swift#L12)

## DiscordRole.Colors

```swift
typealias Colors = DiscordInteractionRole.Colors
```

The same color object returned for interaction roles.

[DocC](/reference/v0.5.0/documentation/silicord/discordrole/colors-swift.typealias/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildContents.swift#L4)

## DiscordRole.flags

```swift
let flags: UInt64?
```

Role flag bits, including unknown bits, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordrole/flags/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildContents.swift#L19)

## DiscordRole.icon

```swift
let icon: String?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordrole/icon/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildContents.swift#L13)

## DiscordRole.id

```swift
let id: RoleID
```

[DocC](/reference/v0.5.0/documentation/silicord/discordrole/id/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildContents.swift#L6)

## DiscordRole.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordrole/init%28from%3A%29/)

## DiscordRole.isHoisted

```swift
let isHoisted: Bool
```

[DocC](/reference/v0.5.0/documentation/silicord/discordrole/ishoisted/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildContents.swift#L15)

## DiscordRole.isManaged

```swift
let isManaged: Bool
```

[DocC](/reference/v0.5.0/documentation/silicord/discordrole/ismanaged/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildContents.swift#L16)

## DiscordRole.isMentionable

```swift
let isMentionable: Bool
```

[DocC](/reference/v0.5.0/documentation/silicord/discordrole/ismentionable/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildContents.swift#L17)

## DiscordRole.name

```swift
let name: String
```

[DocC](/reference/v0.5.0/documentation/silicord/discordrole/name/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildContents.swift#L7)

## DiscordRole.permissions

```swift
let permissions: DiscordPermissionBits
```

[DocC](/reference/v0.5.0/documentation/silicord/discordrole/permissions/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildContents.swift#L8)

## DiscordRole.position

```swift
let position: Int
```

[DocC](/reference/v0.5.0/documentation/silicord/discordrole/position/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildContents.swift#L9)

## DiscordRole.tags

```swift
let tags: Tags?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordrole/tags-swift.property/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildContents.swift#L20)

## DiscordRole.Tags

```swift
struct Tags
```

Links to the role's managing resources and markers for special role types.

[DocC](/reference/v0.5.0/documentation/silicord/discordrole/tags-swift.struct/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildContents.swift#L33)

## DiscordRole.Tags.botID

```swift
let botID: UserID?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordrole/tags-swift.struct/botid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildContents.swift#L34)

## DiscordRole.Tags.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordrole/tags-swift.struct/init%28from%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildContents.swift#L50)

## DiscordRole.Tags.integrationID

```swift
let integrationID: IntegrationID?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordrole/tags-swift.struct/integrationid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildContents.swift#L35)

## DiscordRole.Tags.isAvailableForPurchase

```swift
let isAvailableForPurchase: Bool
```

[DocC](/reference/v0.5.0/documentation/silicord/discordrole/tags-swift.struct/isavailableforpurchase/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildContents.swift#L38)

## DiscordRole.Tags.isGuildConnection

```swift
let isGuildConnection: Bool
```

[DocC](/reference/v0.5.0/documentation/silicord/discordrole/tags-swift.struct/isguildconnection/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildContents.swift#L39)

## DiscordRole.Tags.isPremiumSubscriber

```swift
let isPremiumSubscriber: Bool
```

[DocC](/reference/v0.5.0/documentation/silicord/discordrole/tags-swift.struct/ispremiumsubscriber/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildContents.swift#L37)

## DiscordRole.Tags.subscriptionListingID

```swift
let subscriptionListingID: RoleSubscriptionListingID?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordrole/tags-swift.struct/subscriptionlistingid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildContents.swift#L36)

## DiscordRole.unicodeEmoji

```swift
let unicodeEmoji: String?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordrole/unicodeemoji/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildContents.swift#L14)
