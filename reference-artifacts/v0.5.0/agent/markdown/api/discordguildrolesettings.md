# DiscordGuildRoleSettings

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordguildrolesettings/)

## DiscordGuildRoleSettings

```swift
struct DiscordGuildRoleSettings
```

The settings shared by guild role creation and editing.

Omit fields to use Discord's defaults on creation or leave them unchanged on edit.
If omitted on creation, permissions default to those of @everyone.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildrolesettings/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRoleRequests.swift#L5)

## DiscordGuildRoleSettings.color

```swift
var color: DiscordGuildField<Int>
```

The legacy RGB integer. Prefer ``colors`` for new requests.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildrolesettings/color/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRoleRequests.swift#L9)

## DiscordGuildRoleSettings.colors

```swift
var colors: DiscordGuildField<DiscordGuildRoleColors>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildrolesettings/colors/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRoleRequests.swift#L10)

## DiscordGuildRoleSettings.encode(to:)

```swift
func encode(to encoder: any Encoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildrolesettings/encode%28to%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRoleRequests.swift#L29)

## DiscordGuildRoleSettings.icon

```swift
var icon: DiscordGuildField<DiscordGuildImage>
```

The role's image icon, or null to clear it. Requires the Role Icons guild feature.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildrolesettings/icon/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRoleRequests.swift#L13)

## DiscordGuildRoleSettings.init(name:)

```swift
init(name: DiscordGuildField<String> = .omitted)
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildrolesettings/init%28name%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRoleRequests.swift#L18)

## DiscordGuildRoleSettings.isHoisted

```swift
var isHoisted: DiscordGuildField<Bool>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildrolesettings/ishoisted/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRoleRequests.swift#L11)

## DiscordGuildRoleSettings.isMentionable

```swift
var isMentionable: DiscordGuildField<Bool>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildrolesettings/ismentionable/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRoleRequests.swift#L16)

## DiscordGuildRoleSettings.name

```swift
var name: DiscordGuildField<String>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildrolesettings/name/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRoleRequests.swift#L6)

## DiscordGuildRoleSettings.permissions

```swift
var permissions: DiscordGuildField<DiscordPermissionBits>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildrolesettings/permissions/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRoleRequests.swift#L7)

## DiscordGuildRoleSettings.unicodeEmoji

```swift
var unicodeEmoji: DiscordGuildField<String>
```

The role's standard emoji icon, or null to clear it. Requires the Role Icons guild feature.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildrolesettings/unicodeemoji/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildRoleRequests.swift#L15)
