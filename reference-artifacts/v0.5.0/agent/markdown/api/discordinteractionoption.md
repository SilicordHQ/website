# DiscordInteractionOption

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordinteractionoption/)

## DiscordInteractionOption

```swift
struct DiscordInteractionOption
```

An argument or selected branch sent with a command or autocomplete interaction.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionoption/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionOption.swift#L4)

## DiscordInteractionOption.isFocused

```swift
let isFocused: Bool
```

Whether this option is the currently edited autocomplete argument.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionoption/isfocused/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionOption.swift#L42)

## DiscordInteractionOption.kind

```swift
var kind: DiscordApplicationCommandOption.Kind? { get }
```

The known option type, if recognized.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionoption/kind/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionOption.swift#L38)

## DiscordInteractionOption.name

```swift
let name: String
```

The canonical parameter, subcommand, or group name.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionoption/name/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionOption.swift#L34)

## DiscordInteractionOption.type

```swift
let type: Int
```

The original numeric option type, including unknown values.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionoption/type/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionOption.swift#L36)

## DiscordInteractionOption.Value

```swift
enum Value
```

The wire value interpreted according to the option's declared type.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionoption/value-swift.enum/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionOption.swift#L6)

## DiscordInteractionOption.Value.attachment(_:)

```swift
case attachment(AttachmentID)
```

An attachment ID, whether or not Discord resolved it.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionoption/value-swift.enum/attachment%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionOption.swift#L28)

## DiscordInteractionOption.Value.boolean(_:)

```swift
case boolean(Bool)
```

A Boolean.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionoption/value-swift.enum/boolean%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionOption.swift#L18)

## DiscordInteractionOption.Value.channel(_:)

```swift
case channel(ChannelID)
```

A channel ID, whether or not Discord resolved it.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionoption/value-swift.enum/channel%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionOption.swift#L22)

## DiscordInteractionOption.Value.integer(_:)

```swift
case integer(Int64)
```

An exact integer in Discord's safe integer range.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionoption/value-swift.enum/integer%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionOption.swift#L14)

## DiscordInteractionOption.Value.mentionable(_:)

```swift
case mentionable(MentionableID)
```

A user or role ID. Consult resolved data to distinguish them.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionoption/value-swift.enum/mentionable%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionOption.swift#L26)

## DiscordInteractionOption.Value.number(_:)

```swift
case number(Double)
```

A finite Discord number.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionoption/value-swift.enum/number%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionOption.swift#L16)

## DiscordInteractionOption.Value.role(_:)

```swift
case role(RoleID)
```

A role ID, whether or not Discord resolved it.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionoption/value-swift.enum/role%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionOption.swift#L24)

## DiscordInteractionOption.Value.string(_:)

```swift
case string(String)
```

Text, which can be incomplete during autocomplete.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionoption/value-swift.enum/string%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionOption.swift#L12)

## DiscordInteractionOption.Value.subcommand(_:)

```swift
case subcommand([DiscordInteractionOption])
```

The selected subcommand's arguments.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionoption/value-swift.enum/subcommand%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionOption.swift#L8)

## DiscordInteractionOption.Value.subcommandGroup(_:)

```swift
case subcommandGroup([DiscordInteractionOption])
```

The selected group and its subcommand.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionoption/value-swift.enum/subcommandgroup%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionOption.swift#L10)

## DiscordInteractionOption.Value.unsupported(type:)

```swift
case unsupported(type: Int)
```

An unrecognized type code. The value is not interpreted or retained.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionoption/value-swift.enum/unsupported%28type%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionOption.swift#L30)

## DiscordInteractionOption.Value.user(_:)

```swift
case user(UserID)
```

A user ID, whether or not Discord resolved it.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionoption/value-swift.enum/user%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionOption.swift#L20)

## DiscordInteractionOption.value

```swift
let value: Value
```

The supplied argument or selected branch.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionoption/value-swift.property/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionOption.swift#L40)
