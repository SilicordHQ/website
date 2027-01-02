# DiscordUserCommandInvocation

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordusercommandinvocation/)

## DiscordUserCommandInvocation

```swift
struct DiscordUserCommandInvocation
```

A user context menu invocation.

[DocC](/reference/v0.5.0/documentation/silicord/discordusercommandinvocation/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L114)

## DiscordUserCommandInvocation.command

```swift
let command: DiscordInvokedCommand
```

The invoked command.

[DocC](/reference/v0.5.0/documentation/silicord/discordusercommandinvocation/command/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L118)

## DiscordUserCommandInvocation.interaction

```swift
let interaction: DiscordInteractionMetadata
```

The interaction's source and caller.

[DocC](/reference/v0.5.0/documentation/silicord/discordusercommandinvocation/interaction/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L116)

## DiscordUserCommandInvocation.resolved

```swift
let resolved: DiscordInteractionResolvedData?
```

Resources supplied by Discord, if any.

[DocC](/reference/v0.5.0/documentation/silicord/discordusercommandinvocation/resolved/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L122)

## DiscordUserCommandInvocation.targetID

```swift
let targetID: UserID
```

The selected user ID, even when the user was not resolved.

[DocC](/reference/v0.5.0/documentation/silicord/discordusercommandinvocation/targetid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L120)

## DiscordUserCommandInvocation.targetMember

```swift
var targetMember: DiscordInteractionMember? { get }
```

The selected user's guild member information, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordusercommandinvocation/targetmember/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L126)

## DiscordUserCommandInvocation.targetUser

```swift
var targetUser: DiscordUser? { get }
```

The selected user, when Discord supplied it.

[DocC](/reference/v0.5.0/documentation/silicord/discordusercommandinvocation/targetuser/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L124)
