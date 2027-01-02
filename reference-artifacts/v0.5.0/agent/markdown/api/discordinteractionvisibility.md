# DiscordInteractionVisibility

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordinteractionvisibility/)

## DiscordInteractionVisibility

```swift
enum DiscordInteractionVisibility
```

Visibility requested when sending or deferring an interaction message.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionvisibility/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L2)

## DiscordInteractionVisibility.channel

```swift
case channel
```

Request a normal message. Discord can enforce ephemeral visibility in some contexts.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionvisibility/channel/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L4)

## DiscordInteractionVisibility.ephemeral

```swift
case ephemeral
```

Request a message visible only to the invoking user.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionvisibility/ephemeral/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L6)
