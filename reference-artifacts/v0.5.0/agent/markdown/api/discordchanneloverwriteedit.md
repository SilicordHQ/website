# DiscordChannelOverwriteEdit

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordchanneloverwriteedit/)

## DiscordChannelOverwriteEdit

```swift
struct DiscordChannelOverwriteEdit
```

A permission overwrite to set or include in a guild channel request.

Discord treats omitted or null permission bitsets as zero, not as an instruction
to keep existing bits. Supply both bitsets when replacing an existing overwrite.

[DocC](/reference/v0.5.0/documentation/silicord/discordchanneloverwriteedit/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannelPermissionOverwrite.swift#L56)

## DiscordChannelOverwriteEdit.allow

```swift
var allow: DiscordGuildField<DiscordPermissionBits>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordchanneloverwriteedit/allow/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannelPermissionOverwrite.swift#L58)

## DiscordChannelOverwriteEdit.deny

```swift
var deny: DiscordGuildField<DiscordPermissionBits>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordchanneloverwriteedit/deny/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannelPermissionOverwrite.swift#L59)

## DiscordChannelOverwriteEdit.encode(to:)

```swift
func encode(to encoder: any Encoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordchanneloverwriteedit/encode%28to%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannelPermissionOverwrite.swift#L78)

## DiscordChannelOverwriteEdit.init(_:)

```swift
init(_ overwrite: DiscordChannelPermissionOverwrite)
```

Copies both bitsets from an existing overwrite.

[DocC](/reference/v0.5.0/documentation/silicord/discordchanneloverwriteedit/init%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannelPermissionOverwrite.swift#L72)

## DiscordChannelOverwriteEdit.init(target:allow:deny:)

```swift
init(target: DiscordChannelOverwriteTarget, allow: DiscordGuildField<DiscordPermissionBits> = .omitted, deny: DiscordGuildField<DiscordPermissionBits> = .omitted)
```

[DocC](/reference/v0.5.0/documentation/silicord/discordchanneloverwriteedit/init%28target%3Aallow%3Adeny%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannelPermissionOverwrite.swift#L61)

## DiscordChannelOverwriteEdit.target

```swift
var target: DiscordChannelOverwriteTarget
```

[DocC](/reference/v0.5.0/documentation/silicord/discordchanneloverwriteedit/target/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordChannelPermissionOverwrite.swift#L57)
