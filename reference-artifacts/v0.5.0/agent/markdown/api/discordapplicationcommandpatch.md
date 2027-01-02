# DiscordApplicationCommandPatch

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandpatch/)

## DiscordApplicationCommandPatch

```swift
struct DiscordApplicationCommandPatch
```

A partial edit to an existing command. Supply its current kind, not a new kind.

Nil leaves a non-nullable field unchanged. Nullable fields distinguish omission,
clearing with null, and supplying a replacement. Discord validates the result
against fields not included here; editing does not fetch the command first.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandpatch/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandPatch.swift#L67)

## DiscordApplicationCommandPatch.contexts

```swift
let contexts: [DiscordCommandContext]?
```

The replacement supported invocation surfaces. Only sent on global writes.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandpatch/contexts/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandPatch.swift#L92)

## DiscordApplicationCommandPatch.defaultMemberPermissions

```swift
let defaultMemberPermissions: DiscordCommandField<DiscordPermissionBits>
```

The default member permissions, or null to clear the requirement.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandpatch/defaultmemberpermissions/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandPatch.swift#L88)

## DiscordApplicationCommandPatch.init(_:name:nameLocalizations:defaultMemberPermissions:installationTypes:contexts:isAgeRestricted:)

```swift
init(_ kind: Kind, name: String? = nil, nameLocalizations: DiscordCommandField<[String : String]> = .omitted, defaultMemberPermissions: DiscordCommandField<DiscordPermissionBits> = .omitted, installationTypes: [DiscordCommandInstallation]? = nil, contexts: [DiscordCommandContext]? = nil, isAgeRestricted: Bool? = nil)
```

Creates a partial edit. The command's kind is not sent to Discord.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandpatch/init%28_%3Aname%3Anamelocalizations%3Adefaultmemberpermissions%3Ainstallationtypes%3Acontexts%3Aisagerestricted%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandPatch.swift#L97)

## DiscordApplicationCommandPatch.installationTypes

```swift
let installationTypes: [DiscordCommandInstallation]?
```

The replacement supported installations. Only sent on global writes.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandpatch/installationtypes/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandPatch.swift#L90)

## DiscordApplicationCommandPatch.isAgeRestricted

```swift
let isAgeRestricted: Bool?
```

The replacement age-restriction setting.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandpatch/isagerestricted/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandPatch.swift#L94)

## DiscordApplicationCommandPatch.Kind

```swift
enum Kind
```

The existing command kind and the kind-specific fields to edit.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandpatch/kind-swift.enum/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandPatch.swift#L69)

## DiscordApplicationCommandPatch.Kind.chatInput(description:descriptionLocalizations:options:)

```swift
case chatInput(description: String? = nil, descriptionLocalizations: DiscordCommandField<[String : String]> = .omitted, options: DiscordCommandOptions? = nil)
```

Changes to slash-only fields. `.arguments([])` clears the options.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandpatch/kind-swift.enum/chatinput%28description%3Adescriptionlocalizations%3Aoptions%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandPatch.swift#L71)

## DiscordApplicationCommandPatch.Kind.message

```swift
case message
```

A message context menu command; only shared fields may change.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandpatch/kind-swift.enum/message/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandPatch.swift#L78)

## DiscordApplicationCommandPatch.Kind.user

```swift
case user
```

A user context menu command; only shared fields may change.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandpatch/kind-swift.enum/user/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandPatch.swift#L76)

## DiscordApplicationCommandPatch.kind

```swift
let kind: Kind
```

The existing command kind and any changes specific to it.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandpatch/kind-swift.property/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandPatch.swift#L82)

## DiscordApplicationCommandPatch.name

```swift
let name: String?
```

The replacement canonical name, if supplied.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandpatch/name/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandPatch.swift#L84)

## DiscordApplicationCommandPatch.nameLocalizations

```swift
let nameLocalizations: DiscordCommandField<[String : String]>
```

The entire replacement localization dictionary, or null to clear it.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandpatch/namelocalizations/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandPatch.swift#L86)
