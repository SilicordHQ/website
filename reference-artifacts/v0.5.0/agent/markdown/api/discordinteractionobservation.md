# DiscordInteractionObservation

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordinteractionobservation/)

## DiscordInteractionObservation

```swift
indirect enum DiscordInteractionObservation
```

A token-free observation of an INTERACTION_CREATE dispatch.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionobservation/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L2)

## DiscordInteractionObservation.autocomplete(_:)

```swift
case autocomplete(DiscordAutocompleteInvocation)
```

An autocomplete request with the arguments supplied so far.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionobservation/autocomplete%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L10)

## DiscordInteractionObservation.malformed(_:)

```swift
case malformed(DiscordInteractionSummary)
```

The interaction could not be decoded. Only independently decoded identifiers and codes are retained.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionobservation/malformed%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L14)

## DiscordInteractionObservation.messageCommand(_:)

```swift
case messageCommand(DiscordMessageCommandInvocation)
```

A command invoked on a message.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionobservation/messagecommand%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L8)

## DiscordInteractionObservation.slashCommand(_:)

```swift
case slashCommand(DiscordSlashCommandInvocation)
```

A submitted slash command.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionobservation/slashcommand%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L4)

## DiscordInteractionObservation.unsupported(_:)

```swift
case unsupported(DiscordInteractionSummary)
```

The interaction, command type, or wire version is not supported.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionobservation/unsupported%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L12)

## DiscordInteractionObservation.userCommand(_:)

```swift
case userCommand(DiscordUserCommandInvocation)
```

A command invoked on a user.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionobservation/usercommand%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L6)
