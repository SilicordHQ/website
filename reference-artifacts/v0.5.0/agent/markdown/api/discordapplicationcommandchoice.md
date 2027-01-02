# DiscordApplicationCommandChoice

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandchoice/)

## DiscordApplicationCommandChoice

```swift
struct DiscordApplicationCommandChoice
```

A static choice returned in a command option.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandchoice/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L202)

## DiscordApplicationCommandChoice.localizedName

```swift
let localizedName: String?
```

The label localized for the request, when returned.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandchoice/localizedname/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L218)

## DiscordApplicationCommandChoice.name

```swift
let name: String
```

The default display label.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandchoice/name/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L214)

## DiscordApplicationCommandChoice.nameLocalizations

```swift
let nameLocalizations: DiscordCommandField<[String : String]>
```

The display label's full localization dictionary, when returned.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandchoice/namelocalizations/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L216)

## DiscordApplicationCommandChoice.Value

```swift
enum Value
```

A documented static choice value.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandchoice/value-swift.enum/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L204)

## DiscordApplicationCommandChoice.Value.integer(_:)

```swift
case integer(Int64)
```

An integer option value.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandchoice/value-swift.enum/integer%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L208)

## DiscordApplicationCommandChoice.Value.number(_:)

```swift
case number(Double)
```

A number option value, even when mathematically integral.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandchoice/value-swift.enum/number%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L210)

## DiscordApplicationCommandChoice.Value.string(_:)

```swift
case string(String)
```

A string option value.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandchoice/value-swift.enum/string%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L206)

## DiscordApplicationCommandChoice.value

```swift
let value: Value
```

The choice value decoded according to the containing option.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandchoice/value-swift.property/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L220)
