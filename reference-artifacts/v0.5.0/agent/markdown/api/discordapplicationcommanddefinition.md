# DiscordApplicationCommandDefinition

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommanddefinition/)

## DiscordApplicationCommandDefinition

```swift
struct DiscordApplicationCommandDefinition
```

A complete definition for a slash command or a context menu command.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommanddefinition/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L34)

## DiscordApplicationCommandDefinition.contexts

```swift
let contexts: [DiscordCommandContext]?
```

Invocation surfaces supported by the command. Omission leaves the default to Discord.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommanddefinition/contexts/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L55)

## DiscordApplicationCommandDefinition.defaultMemberPermissions

```swift
let defaultMemberPermissions: DiscordCommandField<DiscordPermissionBits>
```

The default member permission requirement. The decimal value `"0"` disables
use by default except for administrators or members with an explicit override.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommanddefinition/defaultmemberpermissions/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L51)

## DiscordApplicationCommandDefinition.init(_:name:defaultMemberPermissions:installationTypes:contexts:isAgeRestricted:)

```swift
init(_ kind: Kind, name: DiscordCommandText, defaultMemberPermissions: DiscordCommandField<DiscordPermissionBits> = .omitted, installationTypes: [DiscordCommandInstallation]? = nil, contexts: [DiscordCommandContext]? = nil, isAgeRestricted: Bool? = nil)
```

Creates a definition. REST operations omit installation types and contexts on guild writes.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommanddefinition/init%28_%3Aname%3Adefaultmemberpermissions%3Ainstallationtypes%3Acontexts%3Aisagerestricted%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L60)

## DiscordApplicationCommandDefinition.installationTypes

```swift
let installationTypes: [DiscordCommandInstallation]?
```

Installations supported by the command. Omission leaves the default to Discord.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommanddefinition/installationtypes/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L53)

## DiscordApplicationCommandDefinition.isAgeRestricted

```swift
let isAgeRestricted: Bool?
```

Whether Discord should restrict the command to age-appropriate surfaces.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommanddefinition/isagerestricted/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L57)

## DiscordApplicationCommandDefinition.Kind

```swift
enum Kind
```

The command kind and the fields it supports.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommanddefinition/kind-swift.enum/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L36)

## DiscordApplicationCommandDefinition.Kind.chatInput(description:options:)

```swift
case chatInput(description: DiscordCommandText, options: DiscordCommandOptions = .arguments([]))
```

A slash command with either arguments or branches.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommanddefinition/kind-swift.enum/chatinput%28description%3Aoptions%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L38)

## DiscordApplicationCommandDefinition.Kind.message

```swift
case message
```

A message context menu command.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommanddefinition/kind-swift.enum/message/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L42)

## DiscordApplicationCommandDefinition.Kind.user

```swift
case user
```

A user context menu command.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommanddefinition/kind-swift.enum/user/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L40)

## DiscordApplicationCommandDefinition.kind

```swift
let kind: Kind
```

Determines the invocation surface and available definition fields.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommanddefinition/kind-swift.property/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L46)

## DiscordApplicationCommandDefinition.name

```swift
let name: DiscordCommandText
```

The canonical command name and its translations.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommanddefinition/name/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandDefinition.swift#L48)
