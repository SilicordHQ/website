# DiscordCommandArguments

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordcommandarguments/)

## DiscordCommandArguments

```swift
struct DiscordCommandArguments
```

Validated leaf arguments keyed by their canonical names.

[DocC](/reference/v0.4.0/documentation/silicord/discordcommandarguments/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Commands/DiscordCommandRouter.swift#L2)

## DiscordCommandArguments.subscript(_:)

```swift
subscript(name: String) -> DiscordInteractionOption.Value? { get }
```

The submitted value, or nil if the argument was omitted.

[DocC](/reference/v0.4.0/documentation/silicord/discordcommandarguments/subscript%28_%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Commands/DiscordCommandRouter.swift#L8)
