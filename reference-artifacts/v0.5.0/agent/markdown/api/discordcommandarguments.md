# DiscordCommandArguments

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordcommandarguments/)

## DiscordCommandArguments

```swift
struct DiscordCommandArguments
```

Validated leaf arguments keyed by their canonical names.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandarguments/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordCommandRouter.swift#L2)

## DiscordCommandArguments.subscript(_:)

```swift
subscript(name: String) -> DiscordInteractionOption.Value? { get }
```

The submitted value, or nil if the argument was omitted.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandarguments/subscript%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordCommandRouter.swift#L8)
