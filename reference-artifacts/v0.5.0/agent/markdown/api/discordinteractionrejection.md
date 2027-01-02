# DiscordInteractionRejection

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordinteractionrejection/)

## DiscordInteractionRejection

```swift
enum DiscordInteractionRejection
```

Why an identifiable interaction could not be routed to a handler.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionrejection/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L123)

## DiscordInteractionRejection.commandMismatch

```swift
case commandMismatch
```

The canonical name, kind, or registration scope did not match the binding.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionrejection/commandmismatch/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L131)

## DiscordInteractionRejection.invalidArguments

```swift
case invalidArguments
```

An argument was unknown, duplicated, unsupported, or had the wrong type or value.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionrejection/invalidarguments/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L135)

## DiscordInteractionRejection.invalidCommandPath

```swift
case invalidCommandPath
```

There was no invocable canonical path matching the supplied branch structure.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionrejection/invalidcommandpath/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L133)

## DiscordInteractionRejection.missingRequiredArguments

```swift
case missingRequiredArguments
```

A submitted command omitted a required argument.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionrejection/missingrequiredarguments/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L137)

## DiscordInteractionRejection.unhandled

```swift
case unhandled
```

No handler was configured for this kind of interaction.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionrejection/unhandled/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L125)

## DiscordInteractionRejection.unhandledAutocomplete

```swift
case unhandledAutocomplete
```

The focus did not identify a configured autocomplete handler on this path.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionrejection/unhandledautocomplete/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L139)

## DiscordInteractionRejection.unknownCommand

```swift
case unknownCommand
```

The registered command ID is not in the prepared router.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionrejection/unknowncommand/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L129)

## DiscordInteractionRejection.wrongApplication

```swift
case wrongApplication
```

The prepared router belongs to a different application.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionrejection/wrongapplication/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L127)
