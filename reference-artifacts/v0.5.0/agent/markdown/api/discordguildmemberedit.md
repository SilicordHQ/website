# DiscordGuildMemberEdit

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordguildmemberedit/)

## DiscordGuildMemberEdit

```swift
struct DiscordGuildMemberEdit
```

A partial update to a guild member. Leave fields omitted to avoid changing them.

Discord validates the bot's permissions, role hierarchy, and the member's current state.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildmemberedit/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMemberEdit.swift#L6)

## DiscordGuildMemberEdit.communicationDisabledUntil

```swift
var communicationDisabledUntil: DiscordGuildField<Date>
```

Sets a timeout up to 28 days in the future, or removes it with null. Requires Moderate Members.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildmemberedit/communicationdisableduntil/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMemberEdit.swift#L18)

## DiscordGuildMemberEdit.encode(to:)

```swift
func encode(to encoder: any Encoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildmemberedit/encode%28to%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMemberEdit.swift#L34)

## DiscordGuildMemberEdit.flags

```swift
var flags: DiscordGuildField<DiscordGuildMemberFlags>
```

Sets editable member flags. Discord determines which bits and permissions apply.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildmemberedit/flags/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMemberEdit.swift#L20)

## DiscordGuildMemberEdit.init()

```swift
init()
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildmemberedit/init%28%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMemberEdit.swift#L22)

## DiscordGuildMemberEdit.isDeafened

```swift
var isDeafened: DiscordGuildField<Bool>
```

Changes server deafen. Requires Deafen Members and a member connected to voice.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildmemberedit/isdeafened/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMemberEdit.swift#L14)

## DiscordGuildMemberEdit.isMuted

```swift
var isMuted: DiscordGuildField<Bool>
```

Changes server mute. Requires Mute Members and a member connected to voice.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildmemberedit/ismuted/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMemberEdit.swift#L12)

## DiscordGuildMemberEdit.nickname

```swift
var nickname: DiscordGuildField<String>
```

The new nickname (up to 32 characters), or null to clear it. Requires Manage Nicknames.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildmemberedit/nickname/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMemberEdit.swift#L8)

## DiscordGuildMemberEdit.roles

```swift
var roles: DiscordGuildField<[RoleID]>
```

Replaces assigned roles. Pass an empty array to remove all assignable roles. Requires Manage Roles.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildmemberedit/roles/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMemberEdit.swift#L10)

## DiscordGuildMemberEdit.voiceChannelID

```swift
var voiceChannelID: DiscordGuildField<ChannelID>
```

Moves a connected member, or disconnects them with null. Requires Move Members and access to connect.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildmemberedit/voicechannelid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMemberEdit.swift#L16)
