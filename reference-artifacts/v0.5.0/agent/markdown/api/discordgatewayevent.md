# DiscordGatewayEvent

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordgatewayevent/)

## DiscordGatewayEvent

```swift
struct DiscordGatewayEvent
```

A Discord Gateway dispatch and its position in this connection's local event stream.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayevent/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L4)

## DiscordGatewayEvent.customMirror

```swift
var customMirror: Mirror { get }
```

Reflection omits server-provided text and bodies.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayevent/custommirror/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L107)

## DiscordGatewayEvent.debugDescription

```swift
var debugDescription: String { get }
```

A debug description that omits server-provided text and bodies.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayevent/debugdescription/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L104)

## DiscordGatewayEvent.deliveryIndex

```swift
let deliveryIndex: UInt64
```

The one-based dispatch index for this run. It increases across reconnects and new sessions.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayevent/deliveryindex/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L84)

## DiscordGatewayEvent.description

```swift
var description: String { get }
```

A description that omits server-provided text and bodies.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayevent/description/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L99)

## DiscordGatewayEvent.droppedEvents(since:)

```swift
func droppedEvents(since previous: `Self`?) -> UInt64
```

Counts buffer losses since the previous event consumed from this stream.

Pass nil for the first event. Loss can leave derived state incomplete; Resume cannot recover it.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayevent/droppedevents%28since%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L93)

## DiscordGatewayEvent.name

```swift
let name: String
```

The exact Discord event name, including unsupported names.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayevent/name/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L80)

## DiscordGatewayEvent.Payload

```swift
enum Payload
```

The decoded body, or an explicit indication that it was not decoded.

Silicord can add typed cases in minor releases. Update exhaustive switches
when upgrading, or include a `default` for dispatches you do not handle.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayevent/payload-swift.enum/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L9)

## DiscordGatewayEvent.Payload.channelCreate(_:)

```swift
indirect case channelCreate(DiscordChannel)
```

A guild channel was created.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayevent/payload-swift.enum/channelcreate%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L42)

## DiscordGatewayEvent.Payload.channelDelete(_:)

```swift
indirect case channelDelete(DiscordChannel)
```

A channel was deleted.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayevent/payload-swift.enum/channeldelete%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L46)

## DiscordGatewayEvent.Payload.channelPinsUpdate(_:)

```swift
case channelPinsUpdate(DiscordGatewayChannelPinsUpdate)
```

A channel's pins changed.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayevent/payload-swift.enum/channelpinsupdate%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L32)

## DiscordGatewayEvent.Payload.channelUpdate(_:)

```swift
indirect case channelUpdate(DiscordChannel)
```

A channel was updated.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayevent/payload-swift.enum/channelupdate%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L44)

## DiscordGatewayEvent.Payload.guildCreate(_:)

```swift
case guildCreate(DiscordGatewayGuildCreate)
```

A guild was delivered at startup, became available, or was joined.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayevent/payload-swift.enum/guildcreate%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L36)

## DiscordGatewayEvent.Payload.guildDelete(_:)

```swift
case guildDelete(DiscordGatewayGuildDelete)
```

A guild became unavailable or the bot left or was removed.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayevent/payload-swift.enum/guilddelete%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L40)

## DiscordGatewayEvent.Payload.guildEmojisUpdate(_:)

```swift
case guildEmojisUpdate(DiscordGatewayGuildEmojisUpdate)
```

A guild's emoji list changed.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayevent/payload-swift.enum/guildemojisupdate%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L34)

## DiscordGatewayEvent.Payload.guildMemberAdd(_:)

```swift
indirect case guildMemberAdd(DiscordGatewayGuildMemberAdd)
```

A member joined or Discord reported an existing member.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayevent/payload-swift.enum/guildmemberadd%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L66)

## DiscordGatewayEvent.Payload.guildMemberRemove(_:)

```swift
indirect case guildMemberRemove(DiscordGatewayGuildMemberRemove)
```

A user left or was removed from a guild.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayevent/payload-swift.enum/guildmemberremove%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L70)

## DiscordGatewayEvent.Payload.guildMemberUpdate(_:)

```swift
indirect case guildMemberUpdate(DiscordGatewayGuildMemberUpdate)
```

A member or its user object changed.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayevent/payload-swift.enum/guildmemberupdate%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L68)

## DiscordGatewayEvent.Payload.guildRoleCreate(_:)

```swift
indirect case guildRoleCreate(DiscordGatewayGuildRole)
```

A guild role was created.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayevent/payload-swift.enum/guildrolecreate%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L60)

## DiscordGatewayEvent.Payload.guildRoleDelete(_:)

```swift
case guildRoleDelete(DiscordGatewayGuildRoleDelete)
```

A guild role was deleted.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayevent/payload-swift.enum/guildroledelete%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L64)

## DiscordGatewayEvent.Payload.guildRoleUpdate(_:)

```swift
indirect case guildRoleUpdate(DiscordGatewayGuildRole)
```

A guild role was updated.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayevent/payload-swift.enum/guildroleupdate%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L62)

## DiscordGatewayEvent.Payload.guildUpdate(_:)

```swift
indirect case guildUpdate(DiscordGatewayGuild)
```

Discord supplied updated guild data, not a REST snapshot.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayevent/payload-swift.enum/guildupdate%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L38)

## DiscordGatewayEvent.Payload.interactionCreate(_:)

```swift
case interactionCreate(DiscordInteractionObservation)
```

A token-free observation of an interaction, including unsupported or malformed variants.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayevent/payload-swift.enum/interactioncreate%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L72)

## DiscordGatewayEvent.Payload.malformed

```swift
case malformed
```

The dispatch was received in sequence, but its supported body did not decode.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayevent/payload-swift.enum/malformed/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L76)

## DiscordGatewayEvent.Payload.messageCreate(_:)

```swift
case messageCreate(DiscordGatewayMessageCreate)
```

A message was created.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayevent/payload-swift.enum/messagecreate%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L15)

## DiscordGatewayEvent.Payload.messageDelete(_:)

```swift
case messageDelete(DiscordGatewayMessageDelete)
```

A message was deleted.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayevent/payload-swift.enum/messagedelete%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L20)

## DiscordGatewayEvent.Payload.messageDeleteBulk(_:)

```swift
case messageDeleteBulk(DiscordGatewayMessageDeleteBulk)
```

Messages were deleted in bulk.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayevent/payload-swift.enum/messagedeletebulk%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L22)

## DiscordGatewayEvent.Payload.messageReactionAdd(_:)

```swift
indirect case messageReactionAdd(DiscordGatewayMessageReactionAdd)
```

A user added a reaction.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayevent/payload-swift.enum/messagereactionadd%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L24)

## DiscordGatewayEvent.Payload.messageReactionRemove(_:)

```swift
case messageReactionRemove(DiscordGatewayMessageReactionRemove)
```

A user's reaction was removed.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayevent/payload-swift.enum/messagereactionremove%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L26)

## DiscordGatewayEvent.Payload.messageReactionRemoveAll(_:)

```swift
case messageReactionRemoveAll(DiscordGatewayMessageReactionRemoveAll)
```

All reactions were removed from a message.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayevent/payload-swift.enum/messagereactionremoveall%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L28)

## DiscordGatewayEvent.Payload.messageReactionRemoveEmoji(_:)

```swift
case messageReactionRemoveEmoji(DiscordGatewayMessageReactionRemoveEmoji)
```

All reactions using a specific emoji were removed from a message.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayevent/payload-swift.enum/messagereactionremoveemoji%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L30)

## DiscordGatewayEvent.Payload.messageUpdate(_:)

```swift
indirect case messageUpdate(DiscordGatewayMessageUpdate)
```

Discord supplied a partial message update.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayevent/payload-swift.enum/messageupdate%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L18)

## DiscordGatewayEvent.Payload.ready(_:)

```swift
case ready(DiscordGatewayReady)
```

A fresh Identify established a session.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayevent/payload-swift.enum/ready%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L11)

## DiscordGatewayEvent.Payload.resumed(_:)

```swift
case resumed(DiscordGatewayResumed)
```

Replay completed for an existing session.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayevent/payload-swift.enum/resumed%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L13)

## DiscordGatewayEvent.Payload.threadCreate(_:)

```swift
indirect case threadCreate(DiscordGatewayThreadCreate)
```

A thread was created or became relevant to the bot through membership.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayevent/payload-swift.enum/threadcreate%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L48)

## DiscordGatewayEvent.Payload.threadDelete(_:)

```swift
case threadDelete(DiscordGatewayThreadDelete)
```

A thread was deleted. Only its identifiers and type are supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayevent/payload-swift.enum/threaddelete%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L52)

## DiscordGatewayEvent.Payload.threadListSync(_:)

```swift
case threadListSync(DiscordGatewayThreadListSync)
```

Discord synced active threads visible to the bot.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayevent/payload-swift.enum/threadlistsync%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L54)

## DiscordGatewayEvent.Payload.threadMembersUpdate(_:)

```swift
case threadMembersUpdate(DiscordGatewayThreadMembersUpdate)
```

Users were added to or removed from a thread.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayevent/payload-swift.enum/threadmembersupdate%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L58)

## DiscordGatewayEvent.Payload.threadMemberUpdate(_:)

```swift
indirect case threadMemberUpdate(DiscordGatewayThreadMemberUpdate)
```

The bot's own thread membership was updated.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayevent/payload-swift.enum/threadmemberupdate%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L56)

## DiscordGatewayEvent.Payload.threadUpdate(_:)

```swift
indirect case threadUpdate(DiscordChannel)
```

A thread was updated.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayevent/payload-swift.enum/threadupdate%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L50)

## DiscordGatewayEvent.Payload.unknown(_:)

```swift
case unknown(DiscordGatewayUnknownPayload?)
```

An unsupported event. Nil means its JSON exceeded the 64 KiB retention limit.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayevent/payload-swift.enum/unknown%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L74)

## DiscordGatewayEvent.payload

```swift
let payload: Payload
```

The typed payload, if decoded, or the disposition of the payload.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayevent/payload-swift.property/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L88)

## DiscordGatewayEvent.sequence

```swift
let sequence: Int64
```

The sequence assigned by Discord. Sequences belong to a session.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayevent/sequence/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L82)

## DiscordGatewayEvent.sessionIndex

```swift
let sessionIndex: UInt64
```

The one-based session index. It changes on a fresh READY, but not on RESUMED or replay.

[DocC](/reference/v0.5.0/documentation/silicord/discordgatewayevent/sessionindex/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Gateway/DiscordGatewayEvent.swift#L86)
