# DiscordAutocompleteInvocation

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordautocompleteinvocation/)

## DiscordAutocompleteInvocation

```swift
struct DiscordAutocompleteInvocation
```

A slash command autocomplete request. Required arguments may not have been entered yet.

[DocC](/reference/v0.4.0/documentation/silicord/discordautocompleteinvocation/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L144)

## DiscordAutocompleteInvocation.command

```swift
let command: DiscordInvokedCommand
```

The slash command being edited.

[DocC](/reference/v0.4.0/documentation/silicord/discordautocompleteinvocation/command/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L148)

## DiscordAutocompleteInvocation.focusedOption

```swift
let focusedOption: DiscordInteractionOption
```

The option currently being edited. It may be inside a subcommand.

[DocC](/reference/v0.4.0/documentation/silicord/discordautocompleteinvocation/focusedoption/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L152)

## DiscordAutocompleteInvocation.interaction

```swift
let interaction: DiscordInteractionMetadata
```

The interaction's source and caller.

[DocC](/reference/v0.4.0/documentation/silicord/discordautocompleteinvocation/interaction/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L146)

## DiscordAutocompleteInvocation.options

```swift
let options: [DiscordInteractionOption]
```

Only the arguments and branches Discord supplied so far.

[DocC](/reference/v0.4.0/documentation/silicord/discordautocompleteinvocation/options/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L150)

## DiscordAutocompleteInvocation.resolved

```swift
let resolved: DiscordInteractionResolvedData?
```

Resources supplied by Discord, if any.

[DocC](/reference/v0.4.0/documentation/silicord/discordautocompleteinvocation/resolved/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionObservation.swift#L154)
