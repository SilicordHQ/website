# DiscordApplicationCommand

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommand/)

## DiscordApplicationCommand

```swift
struct DiscordApplicationCommand
```

A command returned by Discord, including its server-assigned identity and revision.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommand/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L2)

## DiscordApplicationCommand.applicationID

```swift
let applicationID: ApplicationID
```

The owning application.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommand/applicationid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L18)

## DiscordApplicationCommand.contexts

```swift
let contexts: DiscordCommandField<[Int]>
```

Numeric invocation contexts. Unknown codes are preserved.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommand/contexts/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L46)

## DiscordApplicationCommand.defaultMemberPermissions

```swift
let defaultMemberPermissions: DiscordCommandField<DiscordPermissionBits>
```

The default member bitset as returned by Discord.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommand/defaultmemberpermissions/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L42)

## DiscordApplicationCommand.description

```swift
let description: String
```

The default description, empty for context menu commands.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommand/description/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L30)

## DiscordApplicationCommand.descriptionLocalizations

```swift
let descriptionLocalizations: DiscordCommandField<[String : String]>
```

Full description localization dictionary, when returned.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommand/descriptionlocalizations/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L34)

## DiscordApplicationCommand.guildID

```swift
let guildID: GuildID?
```

The registration guild. Nil denotes global scope.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommand/guildid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L20)

## DiscordApplicationCommand.handler

```swift
let handler: Int?
```

The numeric Activity entry point handler, when returned.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommand/handler/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L50)

## DiscordApplicationCommand.id

```swift
let id: ApplicationCommandID
```

The registered command's ID.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommand/id/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L16)

## DiscordApplicationCommand.init(from:)

```swift
init(from decoder: any Decoder) throws
```

Decodes a command record without applying request validation to Discord's data.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommand/init%28from%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L66)

## DiscordApplicationCommand.installationTypes

```swift
let installationTypes: [Int]?
```

Numeric installation types. Unknown codes are preserved.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommand/installationtypes/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L44)

## DiscordApplicationCommand.isAgeRestricted

```swift
let isAgeRestricted: Bool?
```

Discord's age restriction setting, when returned.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommand/isagerestricted/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L48)

## DiscordApplicationCommand.Kind

```swift
enum Kind
```

Command kinds known to the library. Activity entry points are read-only here.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommand/kind-swift.enum/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L4)

## DiscordApplicationCommand.Kind.chatInput

```swift
case chatInput
```

A slash command.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommand/kind-swift.enum/chatinput/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L6)

## DiscordApplicationCommand.Kind.init(rawValue:)

```swift
init?(rawValue: Int)
```

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommand/kind-swift.enum/init%28rawvalue%3A%29/)

## DiscordApplicationCommand.Kind.message

```swift
case message
```

A message context menu command.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommand/kind-swift.enum/message/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L10)

## DiscordApplicationCommand.Kind.primaryEntryPoint

```swift
case primaryEntryPoint
```

An Activity entry point.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommand/kind-swift.enum/primaryentrypoint/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L12)

## DiscordApplicationCommand.Kind.user

```swift
case user
```

A user context menu command.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommand/kind-swift.enum/user/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L8)

## DiscordApplicationCommand.kind

```swift
var kind: Kind? { get }
```

The recognized kind, if any.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommand/kind-swift.property/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L26)

## DiscordApplicationCommand.localizedDescription

```swift
let localizedDescription: String?
```

The description localized for the request, when returned instead of the dictionary.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommand/localizeddescription/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L38)

## DiscordApplicationCommand.localizedName

```swift
let localizedName: String?
```

The name localized for the request, when returned instead of the dictionary.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommand/localizedname/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L36)

## DiscordApplicationCommand.name

```swift
let name: String
```

The canonical command name.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommand/name/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L28)

## DiscordApplicationCommand.nameLocalizations

```swift
let nameLocalizations: DiscordCommandField<[String : String]>
```

Full name localization dictionary, when returned.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommand/namelocalizations/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L32)

## DiscordApplicationCommand.options

```swift
let options: [DiscordApplicationCommandOption]?
```

The returned option tree, including any option types not yet recognized.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommand/options/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L40)

## DiscordApplicationCommand.type

```swift
let type: Int
```

The wire type, including unknown values. Omission defaults to chat input.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommand/type/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L24)

## DiscordApplicationCommand.version

```swift
let version: ApplicationCommandVersion
```

Discord's revision identifier.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommand/version/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRecord.swift#L22)
