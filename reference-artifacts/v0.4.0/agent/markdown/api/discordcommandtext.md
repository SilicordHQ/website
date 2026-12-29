# DiscordCommandText

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordcommandtext/)

## DiscordCommandText

```swift
struct DiscordCommandText
```

Text with a default value and optional translations keyed by Discord locale code.

[DocC](/reference/v0.4.0/documentation/silicord/discordcommandtext/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L2)

## DiscordCommandText.init(_:localizations:)

```swift
init(_ value: String, localizations: [String : String] = [:])
```

Creates text for a command, option, or choice. REST writes validate it in context.

[DocC](/reference/v0.4.0/documentation/silicord/discordcommandtext/init%28_%3Alocalizations%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L9)

## DiscordCommandText.localizations

```swift
let localizations: [String : String]
```

Translations keyed by locale, such as `"en-GB"` or `"ja"`.

[DocC](/reference/v0.4.0/documentation/silicord/discordcommandtext/localizations/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L6)

## DiscordCommandText.value

```swift
let value: String
```

The default name or description.

[DocC](/reference/v0.4.0/documentation/silicord/discordcommandtext/value/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L4)
