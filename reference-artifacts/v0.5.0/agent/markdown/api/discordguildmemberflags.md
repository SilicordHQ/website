# DiscordGuildMemberFlags

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordguildmemberflags/)

## DiscordGuildMemberFlags

```swift
struct DiscordGuildMemberFlags
```

Guild member flag bits. Unknown bits are preserved.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildmemberflags/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMember.swift#L27)

## DiscordGuildMemberFlags.automodQuarantinedGuildTag

```swift
static let automodQuarantinedGuildTag: DiscordGuildMemberFlags
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildmemberflags/automodquarantinedguildtag/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMember.swift#L42)

## DiscordGuildMemberFlags.automodQuarantinedUsername

```swift
static let automodQuarantinedUsername: DiscordGuildMemberFlags
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildmemberflags/automodquarantinedusername/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMember.swift#L40)

## DiscordGuildMemberFlags.bypassesVerification

```swift
static let bypassesVerification: DiscordGuildMemberFlags
```

Exempts a member from guild verification requirements. Currently the only editable flag.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildmemberflags/bypassesverification/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMember.swift#L35)

## DiscordGuildMemberFlags.completedHomeActions

```swift
static let completedHomeActions: DiscordGuildMemberFlags
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildmemberflags/completedhomeactions/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMember.swift#L39)

## DiscordGuildMemberFlags.completedOnboarding

```swift
static let completedOnboarding: DiscordGuildMemberFlags
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildmemberflags/completedonboarding/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMember.swift#L33)

## DiscordGuildMemberFlags.didRejoin

```swift
static let didRejoin: DiscordGuildMemberFlags
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildmemberflags/didrejoin/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMember.swift#L32)

## DiscordGuildMemberFlags.dmSettingsUpsellAcknowledged

```swift
static let dmSettingsUpsellAcknowledged: DiscordGuildMemberFlags
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildmemberflags/dmsettingsupsellacknowledged/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMember.swift#L41)

## DiscordGuildMemberFlags.encode(to:)

```swift
func encode(to encoder: any Encoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildmemberflags/encode%28to%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMember.swift#L48)

## DiscordGuildMemberFlags.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildmemberflags/init%28from%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMember.swift#L44)

## DiscordGuildMemberFlags.init(rawValue:)

```swift
init(rawValue: UInt64)
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildmemberflags/init%28rawvalue%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMember.swift#L30)

## DiscordGuildMemberFlags.isGuest

```swift
static let isGuest: DiscordGuildMemberFlags
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildmemberflags/isguest/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMember.swift#L37)

## DiscordGuildMemberFlags.rawValue

```swift
let rawValue: UInt64
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildmemberflags/rawvalue/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMember.swift#L28)

## DiscordGuildMemberFlags.startedHomeActions

```swift
static let startedHomeActions: DiscordGuildMemberFlags
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildmemberflags/startedhomeactions/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMember.swift#L38)

## DiscordGuildMemberFlags.startedOnboarding

```swift
static let startedOnboarding: DiscordGuildMemberFlags
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildmemberflags/startedonboarding/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMember.swift#L36)
