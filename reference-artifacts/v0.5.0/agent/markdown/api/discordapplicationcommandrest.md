# DiscordApplicationCommandREST

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandrest/)

## DiscordApplicationCommandREST

```swift
struct DiscordApplicationCommandREST
```

Bot-authenticated application command operations. All writes are explicit.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandrest/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandREST.swift#L19)

## DiscordApplicationCommandREST.applicationID

```swift
let applicationID: ApplicationID
```

The application these operations manage. This is not inferred from the bot user.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandrest/applicationid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandREST.swift#L23)

## DiscordApplicationCommandREST.bulkOverwrite(in:with:)

```swift
func bulkOverwrite(in scope: DiscordApplicationCommandScope, with definitions: [DiscordApplicationCommandDefinition]) async throws -> [DiscordApplicationCommand]
```

Replaces the entire selected scope, including commands of other types.

Omitted commands are deleted. An empty list clears the scope.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandrest/bulkoverwrite%28in%3Awith%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandREST.swift#L78)

## DiscordApplicationCommandREST.delete(_:in:)

```swift
func delete(_ id: ApplicationCommandID, in scope: DiscordApplicationCommandScope) async throws
```

Deletes a registered command and its permission overrides.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandrest/delete%28_%3Ain%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandREST.swift#L71)

## DiscordApplicationCommandREST.edit(_:in:with:)

```swift
func edit(_ id: ApplicationCommandID, in scope: DiscordApplicationCommandScope, with patch: DiscordApplicationCommandPatch) async throws -> DiscordApplicationCommand
```

Edits the supplied fields of an existing command. Renaming can delete its permission overrides.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandrest/edit%28_%3Ain%3Awith%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandREST.swift#L61)

## DiscordApplicationCommandREST.get(_:in:)

```swift
func get(_ id: ApplicationCommandID, in scope: DiscordApplicationCommandScope) async throws -> DiscordApplicationCommand
```

Fetches one registered command by its ID and registration scope.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandrest/get%28_%3Ain%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandREST.swift#L42)

## DiscordApplicationCommandREST.list(in:withLocalizations:)

```swift
func list(in scope: DiscordApplicationCommandScope, withLocalizations: Bool = true) async throws -> [DiscordApplicationCommand]
```

Lists commands in one registration scope.

Requests full localization dictionaries by default. Pass false to let
Discord return localized display fields instead.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandrest/list%28in%3Awithlocalizations%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandREST.swift#L34)

## DiscordApplicationCommandREST.permissions(for:in:)

```swift
func permissions(for command: ApplicationCommandID, in guild: GuildID) async throws -> DiscordApplicationCommandPermissions
```

Fetches a specific command's permission overrides in a guild.

The command can be registered globally or in this guild.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandrest/permissions%28for%3Ain%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandREST.swift#L105)

## DiscordApplicationCommandREST.permissions(in:)

```swift
func permissions(in guild: GuildID) async throws -> [DiscordApplicationCommandPermissions]
```

Lists this application's command permission sets in a guild, including any application defaults.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandrest/permissions%28in%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandREST.swift#L95)

## DiscordApplicationCommandREST.upsert(_:in:)

```swift
func upsert(_ definition: DiscordApplicationCommandDefinition, in scope: DiscordApplicationCommandScope) async throws -> DiscordApplicationCommand
```

Creates a new command or replaces the command with the same name and type in this scope.

Guild commands become available immediately; global updates can take time to reach clients.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandrest/upsert%28_%3Ain%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandREST.swift#L51)
