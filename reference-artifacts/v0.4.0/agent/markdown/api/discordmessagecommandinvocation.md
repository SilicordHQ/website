# DiscordMessageCommandInvocation

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordmessagecommandinvocation/)

## DiscordMessageCommandInvocation

```swift
struct DiscordMessageCommandInvocation
```

A message context menu invocation.

[DocC](/reference/v0.4.0/documentation/silicord/discordmessagecommandinvocation/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L130)

## DiscordMessageCommandInvocation.command

```swift
let command: DiscordInvokedCommand
```

The invoked command.

[DocC](/reference/v0.4.0/documentation/silicord/discordmessagecommandinvocation/command/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L134)

## DiscordMessageCommandInvocation.interaction

```swift
let interaction: DiscordInteractionMetadata
```

The interaction's source and caller.

[DocC](/reference/v0.4.0/documentation/silicord/discordmessagecommandinvocation/interaction/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L132)

## DiscordMessageCommandInvocation.resolved

```swift
let resolved: DiscordInteractionResolvedData?
```

Resources supplied by Discord, if any.

[DocC](/reference/v0.4.0/documentation/silicord/discordmessagecommandinvocation/resolved/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L138)

## DiscordMessageCommandInvocation.targetID

```swift
let targetID: MessageID
```

The selected message ID, even when the message was not resolved.

[DocC](/reference/v0.4.0/documentation/silicord/discordmessagecommandinvocation/targetid/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L136)

## DiscordMessageCommandInvocation.targetMessage

```swift
var targetMessage: DiscordInteractionMessage? { get }
```

The selected partial message, when Discord supplied it.

[DocC](/reference/v0.4.0/documentation/silicord/discordmessagecommandinvocation/targetmessage/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L140)
