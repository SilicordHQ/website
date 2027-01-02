# DiscordGatewayThreadMembersUpdate

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordgatewaythreadmembersupdate/)

## DiscordGatewayThreadMembersUpdate

```swift
struct DiscordGatewayThreadMembersUpdate
```

A THREAD_MEMBERS_UPDATE dispatch for additions and removals in a visible thread.

With Guilds alone, Discord only sends updates involving the bot. Updates
for other users require the privileged Guild Members intent.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaythreadmembersupdate/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayThreadEvents.swift#L77)

## DiscordGatewayThreadMembersUpdate.AddedMember

```swift
struct AddedMember
```

The data supplied for an added thread member.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaythreadmembersupdate/addedmember/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayThreadEvents.swift#L79)

## DiscordGatewayThreadMembersUpdate.AddedMember.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaythreadmembersupdate/addedmember/init%28from%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayThreadEvents.swift#L87)

## DiscordGatewayThreadMembersUpdate.AddedMember.membership

```swift
let membership: DiscordThreadMember
```

Thread membership, with a guild profile if Discord supplied one.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaythreadmembersupdate/addedmember/membership/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayThreadEvents.swift#L81)

## DiscordGatewayThreadMembersUpdate.AddedMember.presence

```swift
let presence: DiscordGatewayField<DiscordGatewayObject>
```

The nullable presence object, without a dedicated presence schema.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaythreadmembersupdate/addedmember/presence/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayThreadEvents.swift#L83)

## DiscordGatewayThreadMembersUpdate.addedMembers

```swift
let addedMembers: [AddedMember]?
```

Nil when Discord omitted the list, not when it sent an empty list.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaythreadmembersupdate/addedmembers/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayThreadEvents.swift#L99)

## DiscordGatewayThreadMembersUpdate.guildID

```swift
let guildID: GuildID
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaythreadmembersupdate/guildid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayThreadEvents.swift#L95)

## DiscordGatewayThreadMembersUpdate.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaythreadmembersupdate/init%28from%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayThreadEvents.swift#L111)

## DiscordGatewayThreadMembersUpdate.memberCount

```swift
let memberCount: Int
```

Discord's approximate member count, capped at 50.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaythreadmembersupdate/membercount/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayThreadEvents.swift#L97)

## DiscordGatewayThreadMembersUpdate.removedMemberIDs

```swift
let removedMemberIDs: [UserID]?
```

Nil when Discord omitted the list, not when it sent an empty list.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaythreadmembersupdate/removedmemberids/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayThreadEvents.swift#L101)

## DiscordGatewayThreadMembersUpdate.threadID

```swift
let threadID: ChannelID
```

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewaythreadmembersupdate/threadid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayThreadEvents.swift#L94)
