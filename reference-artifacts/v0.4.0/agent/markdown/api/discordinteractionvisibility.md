# DiscordInteractionVisibility

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordinteractionvisibility/)

## DiscordInteractionVisibility

```swift
enum DiscordInteractionVisibility
```

Visibility requested when sending or deferring an interaction message.

[DocC](/reference/v0.4.0/documentation/silicord/discordinteractionvisibility/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L2)

## DiscordInteractionVisibility.channel

```swift
case channel
```

Request a normal message. Discord can enforce ephemeral visibility in some contexts.

[DocC](/reference/v0.4.0/documentation/silicord/discordinteractionvisibility/channel/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L4)

## DiscordInteractionVisibility.ephemeral

```swift
case ephemeral
```

Request a message visible only to the invoking user.

[DocC](/reference/v0.4.0/documentation/silicord/discordinteractionvisibility/ephemeral/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L6)
