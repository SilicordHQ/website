# DiscordSlashCommandInvocation

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordslashcommandinvocation/)

## DiscordSlashCommandInvocation

```swift
struct DiscordSlashCommandInvocation
```

A submitted slash command.

[DocC](/reference/v0.4.0/documentation/silicord/discordslashcommandinvocation/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L102)

## DiscordSlashCommandInvocation.command

```swift
let command: DiscordInvokedCommand
```

The invoked command.

[DocC](/reference/v0.4.0/documentation/silicord/discordslashcommandinvocation/command/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L106)

## DiscordSlashCommandInvocation.interaction

```swift
let interaction: DiscordInteractionMetadata
```

The interaction's source and caller.

[DocC](/reference/v0.4.0/documentation/silicord/discordslashcommandinvocation/interaction/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L104)

## DiscordSlashCommandInvocation.options

```swift
let options: [DiscordInteractionOption]
```

The supplied arguments and selected branches in wire order.

[DocC](/reference/v0.4.0/documentation/silicord/discordslashcommandinvocation/options/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L108)

## DiscordSlashCommandInvocation.resolved

```swift
let resolved: DiscordInteractionResolvedData?
```

Resources supplied by Discord, if any. References can remain unresolved.

[DocC](/reference/v0.4.0/documentation/silicord/discordslashcommandinvocation/resolved/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L110)
