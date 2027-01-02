# DiscordGuildChannelPositionEdit

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordguildchannelpositionedit/)

## DiscordGuildChannelPositionEdit

```swift
struct DiscordGuildChannelPositionEdit
```

A position change or move for one guild channel.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannelpositionedit/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildChannelRequests.swift#L248)

## DiscordGuildChannelPositionEdit.encode(to:)

```swift
func encode(to encoder: any Encoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannelpositionedit/encode%28to%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildChannelRequests.swift#L272)

## DiscordGuildChannelPositionEdit.id

```swift
let id: ChannelID
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannelpositionedit/id/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildChannelRequests.swift#L249)

## DiscordGuildChannelPositionEdit.init(id:position:parentID:lockPermissions:)

```swift
init(id: ChannelID, position: DiscordGuildField<Int> = .omitted, parentID: DiscordGuildField<ChannelID> = .omitted, lockPermissions: DiscordGuildField<Bool> = .omitted)
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannelpositionedit/init%28id%3Aposition%3Aparentid%3Alockpermissions%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildChannelRequests.swift#L256)

## DiscordGuildChannelPositionEdit.lockPermissions

```swift
var lockPermissions: DiscordGuildField<Bool>
```

When moving to a category, syncs the channel's overwrites with the new parent.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannelpositionedit/lockpermissions/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildChannelRequests.swift#L254)

## DiscordGuildChannelPositionEdit.parentID

```swift
var parentID: DiscordGuildField<ChannelID>
```

Null moves the channel out of its parent category.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannelpositionedit/parentid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildChannelRequests.swift#L252)

## DiscordGuildChannelPositionEdit.position

```swift
var position: DiscordGuildField<Int>
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildchannelpositionedit/position/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildChannelRequests.swift#L250)
