# DiscordApplicationCommandValidationError

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandvalidationerror/)

## DiscordApplicationCommandValidationError

```swift
enum DiscordApplicationCommandValidationError
```

A command request rejected locally before contacting Discord.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandvalidationerror/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRequests.swift#L4)

## DiscordApplicationCommandValidationError.commandTooLarge

```swift
case commandTooLarge
```

The known text contribution of a slash command exceeds 8,000 characters.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandvalidationerror/commandtoolarge/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRequests.swift#L32)

## DiscordApplicationCommandValidationError.duplicateCommand

```swift
case duplicateCommand
```

A bulk overwrite contains the same canonical name and type more than once.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandvalidationerror/duplicatecommand/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRequests.swift#L36)

## DiscordApplicationCommandValidationError.duplicateLocalizedOptionName

```swift
case duplicateLocalizedOptionName
```

A localized option name conflicts with another option's default or same-locale name.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandvalidationerror/duplicatelocalizedoptionname/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRequests.swift#L18)

## DiscordApplicationCommandValidationError.duplicateOptionName

```swift
case duplicateOptionName
```

Two sibling options have the same canonical name.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandvalidationerror/duplicateoptionname/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRequests.swift#L16)

## DiscordApplicationCommandValidationError.emptyBranch

```swift
case emptyBranch
```

A branch list or a subcommand group has no children.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandvalidationerror/emptybranch/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRequests.swift#L14)

## DiscordApplicationCommandValidationError.invalidAttachmentFilters

```swift
case invalidAttachmentFilters
```

An attachment option has more than ten filters or an extension is not dot-prefixed and nonempty.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandvalidationerror/invalidattachmentfilters/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRequests.swift#L30)

## DiscordApplicationCommandValidationError.invalidDescription

```swift
case invalidDescription
```

A base or localized description is not 1 to 100 characters.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandvalidationerror/invaliddescription/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRequests.swift#L8)

## DiscordApplicationCommandValidationError.invalidLocale(_:)

```swift
case invalidLocale(String)
```

The localization key is not a documented Discord locale.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandvalidationerror/invalidlocale%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRequests.swift#L10)

## DiscordApplicationCommandValidationError.invalidName

```swift
case invalidName
```

A base or localized name violates the applicable command, option, or choice rules.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandvalidationerror/invalidname/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRequests.swift#L6)

## DiscordApplicationCommandValidationError.invalidNumericRange

```swift
case invalidNumericRange
```

An integer or number bound or choice is outside the documented range, or the bounds are reversed.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandvalidationerror/invalidnumericrange/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRequests.swift#L26)

## DiscordApplicationCommandValidationError.invalidStringChoice

```swift
case invalidStringChoice
```

A supplied string choice value exceeds 100 characters.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandvalidationerror/invalidstringchoice/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRequests.swift#L24)

## DiscordApplicationCommandValidationError.invalidStringLength

```swift
case invalidStringLength
```

String length constraints are out of range or reversed.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandvalidationerror/invalidstringlength/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRequests.swift#L28)

## DiscordApplicationCommandValidationError.privateChannelRequiresUserInstall

```swift
case privateChannelRequiresUserInstall
```

Private channel use was requested with explicit installation types that exclude user install.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandvalidationerror/privatechannelrequiresuserinstall/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRequests.swift#L34)

## DiscordApplicationCommandValidationError.requiredOptionAfterOptional

```swift
case requiredOptionAfterOptional
```

A required argument follows an optional argument.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandvalidationerror/requiredoptionafteroptional/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRequests.swift#L20)

## DiscordApplicationCommandValidationError.tooManyChoices

```swift
case tooManyChoices
```

An option has more than 25 choices.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandvalidationerror/toomanychoices/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRequests.swift#L22)

## DiscordApplicationCommandValidationError.tooManyCommands

```swift
case tooManyCommands
```

A bulk overwrite exceeds Discord's per-scope count for a supported type.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandvalidationerror/toomanycommands/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRequests.swift#L38)

## DiscordApplicationCommandValidationError.tooManyOptions

```swift
case tooManyOptions
```

A sibling option list exceeds Discord's limit of 25 entries.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandvalidationerror/toomanyoptions/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandRequests.swift#L12)
