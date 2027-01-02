# DiscordCommandArgument

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordcommandargument/)

## DiscordCommandArgument

```swift
struct DiscordCommandArgument
```

A leaf argument with settings specific to its Discord option type.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandargument/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L150)

## DiscordCommandArgument.description

```swift
let description: DiscordCommandText
```

The description shown by the command picker.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandargument/description/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L178)

## DiscordCommandArgument.init(_:name:description:isRequired:)

```swift
init(_ kind: Kind, name: DiscordCommandText, description: DiscordCommandText, isRequired: Bool = false)
```

Creates a leaf argument. List required arguments before optional arguments.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandargument/init%28_%3Aname%3Adescription%3Aisrequired%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L183)

## DiscordCommandArgument.isRequired

```swift
let isRequired: Bool
```

Whether the user must supply this argument.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandargument/isrequired/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L180)

## DiscordCommandArgument.Kind

```swift
enum Kind
```

The option type and its permitted configuration.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandargument/kind-swift.enum/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L152)

## DiscordCommandArgument.Kind.attachment(filters:)

```swift
case attachment(filters: [DiscordAttachmentFilter]? = nil)
```

An upload, optionally filtered by at most ten file types.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandargument/kind-swift.enum/attachment%28filters%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L170)

## DiscordCommandArgument.Kind.boolean

```swift
case boolean
```

A true or false value.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandargument/kind-swift.enum/boolean/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L160)

## DiscordCommandArgument.Kind.channel(types:)

```swift
case channel(types: [Int]? = nil)
```

A channel, optionally filtered by Discord channel type codes.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandargument/kind-swift.enum/channel%28types%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L164)

## DiscordCommandArgument.Kind.integer(min:max:suggestions:)

```swift
case integer(min: Int64? = nil, max: Int64? = nil, suggestions: DiscordCommandSuggestions<Int64> = .none)
```

An integer in Discord's safe integer range.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandargument/kind-swift.enum/integer%28min%3Amax%3Asuggestions%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L156)

## DiscordCommandArgument.Kind.mentionable

```swift
case mentionable
```

A user or guild role.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandargument/kind-swift.enum/mentionable/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L168)

## DiscordCommandArgument.Kind.number(min:max:suggestions:)

```swift
case number(min: Double? = nil, max: Double? = nil, suggestions: DiscordCommandSuggestions<Double> = .none)
```

A finite number in Discord's supported double range.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandargument/kind-swift.enum/number%28min%3Amax%3Asuggestions%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L158)

## DiscordCommandArgument.Kind.role

```swift
case role
```

A guild role.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandargument/kind-swift.enum/role/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L166)

## DiscordCommandArgument.Kind.string(minLength:maxLength:suggestions:)

```swift
case string(minLength: Int? = nil, maxLength: Int? = nil, suggestions: DiscordCommandSuggestions<String> = .none)
```

Text with optional character bounds and suggestions.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandargument/kind-swift.enum/string%28minlength%3Amaxlength%3Asuggestions%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L154)

## DiscordCommandArgument.Kind.user

```swift
case user
```

A Discord user.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandargument/kind-swift.enum/user/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L162)

## DiscordCommandArgument.kind

```swift
let kind: Kind
```

The value type and configuration.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandargument/kind-swift.property/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L174)

## DiscordCommandArgument.name

```swift
let name: DiscordCommandText
```

The canonical option name and translations.

[DocC](/reference/v0.5.0/documentation/silicord/discordcommandargument/name/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L176)
