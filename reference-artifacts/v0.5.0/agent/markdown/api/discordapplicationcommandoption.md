# DiscordApplicationCommandOption

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandoption/)

## DiscordApplicationCommandOption

```swift
struct DiscordApplicationCommandOption
```

An option in a returned command's tree. Its fields are not writable definitions.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandoption/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L89)

## DiscordApplicationCommandOption.autocomplete

```swift
let autocomplete: Bool?
```

Whether the option requests autocomplete, when Discord sends the field.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandoption/autocomplete/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L149)

## DiscordApplicationCommandOption.channelTypes

```swift
let channelTypes: [Int]?
```

Numeric channel filters, including unrecognized codes.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandoption/channeltypes/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L139)

## DiscordApplicationCommandOption.choices

```swift
let choices: [DiscordApplicationCommandChoice]?
```

Static choices, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandoption/choices/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L135)

## DiscordApplicationCommandOption.description

```swift
let description: String
```

The canonical option description.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandoption/description/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L123)

## DiscordApplicationCommandOption.descriptionLocalizations

```swift
let descriptionLocalizations: DiscordCommandField<[String : String]>
```

Full description localization dictionary, when returned.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandoption/descriptionlocalizations/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L127)

## DiscordApplicationCommandOption.fileTypes

```swift
let fileTypes: [String]?
```

The file groups and extensions returned for an attachment option.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandoption/filetypes/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L151)

## DiscordApplicationCommandOption.init(from:)

```swift
init(from decoder: any Decoder) throws
```

Decodes the supplied fields and retains the numeric type even when it is unknown.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandoption/init%28from%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L169)

## DiscordApplicationCommandOption.isRequired

```swift
let isRequired: Bool?
```

Whether the option is required, when Discord sends the field.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandoption/isrequired/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L133)

## DiscordApplicationCommandOption.Kind

```swift
enum Kind
```

Discord's documented option types.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandoption/kind-swift.enum/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L91)

## DiscordApplicationCommandOption.Kind.attachment

```swift
case attachment
```

An attachment.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandoption/kind-swift.enum/attachment/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L113)

## DiscordApplicationCommandOption.Kind.boolean

```swift
case boolean
```

A Boolean value.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandoption/kind-swift.enum/boolean/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L101)

## DiscordApplicationCommandOption.Kind.channel

```swift
case channel
```

A channel.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandoption/kind-swift.enum/channel/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L105)

## DiscordApplicationCommandOption.Kind.init(rawValue:)

```swift
init?(rawValue: Int)
```

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandoption/kind-swift.enum/init%28rawvalue%3A%29/)

## DiscordApplicationCommandOption.Kind.integer

```swift
case integer
```

An integer value.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandoption/kind-swift.enum/integer/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L99)

## DiscordApplicationCommandOption.Kind.mentionable

```swift
case mentionable
```

A user or role.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandoption/kind-swift.enum/mentionable/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L109)

## DiscordApplicationCommandOption.Kind.number

```swift
case number
```

A number.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandoption/kind-swift.enum/number/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L111)

## DiscordApplicationCommandOption.Kind.role

```swift
case role
```

A role.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandoption/kind-swift.enum/role/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L107)

## DiscordApplicationCommandOption.Kind.string

```swift
case string
```

A string value.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandoption/kind-swift.enum/string/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L97)

## DiscordApplicationCommandOption.Kind.subcommand

```swift
case subcommand
```

A subcommand.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandoption/kind-swift.enum/subcommand/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L93)

## DiscordApplicationCommandOption.Kind.subcommandGroup

```swift
case subcommandGroup
```

A group of subcommands.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandoption/kind-swift.enum/subcommandgroup/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L95)

## DiscordApplicationCommandOption.Kind.user

```swift
case user
```

A user.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandoption/kind-swift.enum/user/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L103)

## DiscordApplicationCommandOption.kind

```swift
var kind: Kind? { get }
```

The recognized option kind, if any.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandoption/kind-swift.property/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L119)

## DiscordApplicationCommandOption.localizedDescription

```swift
let localizedDescription: String?
```

The description localized for the request, when returned.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandoption/localizeddescription/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L131)

## DiscordApplicationCommandOption.localizedName

```swift
let localizedName: String?
```

The name localized for the request, when returned.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandoption/localizedname/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L129)

## DiscordApplicationCommandOption.maxLength

```swift
let maxLength: Int?
```

The maximum accepted text length, when set.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandoption/maxlength/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L147)

## DiscordApplicationCommandOption.maxValue

```swift
let maxValue: Double?
```

The maximum accepted numeric value, when set.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandoption/maxvalue/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L143)

## DiscordApplicationCommandOption.minLength

```swift
let minLength: Int?
```

The minimum accepted text length, when set.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandoption/minlength/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L145)

## DiscordApplicationCommandOption.minValue

```swift
let minValue: Double?
```

The minimum accepted numeric value, when set.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandoption/minvalue/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L141)

## DiscordApplicationCommandOption.name

```swift
let name: String
```

The canonical option name.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandoption/name/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L121)

## DiscordApplicationCommandOption.nameLocalizations

```swift
let nameLocalizations: DiscordCommandField<[String : String]>
```

Full name localization dictionary, when returned.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandoption/namelocalizations/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L125)

## DiscordApplicationCommandOption.options

```swift
let options: [DiscordApplicationCommandOption]?
```

Nested options, when supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandoption/options/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L137)

## DiscordApplicationCommandOption.type

```swift
let type: Int
```

The raw option type. Unknown values are preserved.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandoption/type/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L117)
