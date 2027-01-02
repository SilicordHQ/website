# DiscordApplicationCommandPermissions

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandpermissions/)

## DiscordApplicationCommandPermissions

```swift
struct DiscordApplicationCommandPermissions
```

Command permission overrides returned for an application in a guild.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandpermissions/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandPermissions.swift#L2)

## DiscordApplicationCommandPermissions.applicationID

```swift
let applicationID: ApplicationID
```

Application owning the permission rules.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandpermissions/applicationid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandPermissions.swift#L54)

## DiscordApplicationCommandPermissions.guildID

```swift
let guildID: GuildID
```

The guild in which the rules apply.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandpermissions/guildid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandPermissions.swift#L56)

## DiscordApplicationCommandPermissions.id

```swift
let id: Snowflake<Target>
```

The command or application Snowflake returned by Discord.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandpermissions/id/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandPermissions.swift#L52)

## DiscordApplicationCommandPermissions.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandpermissions/init%28from%3A%29/)

## DiscordApplicationCommandPermissions.Override

```swift
struct Override
```

A Discord permission override for a role, user, or channel.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandpermissions/override/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandPermissions.swift#L12)

## DiscordApplicationCommandPermissions.Override.id

```swift
let id: Snowflake<Target>
```

The original Snowflake value, including special permission constants.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandpermissions/override/id/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandPermissions.swift#L28)

## DiscordApplicationCommandPermissions.Override.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandpermissions/override/init%28from%3A%29/)

## DiscordApplicationCommandPermissions.Override.isAllowed

```swift
let isAllowed: Bool
```

Whether the target is allowed to use the command.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandpermissions/override/isallowed/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandPermissions.swift#L32)

## DiscordApplicationCommandPermissions.Override.Target

```swift
enum Target
```

A role, user, channel, scope-wide constant, or future type.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandpermissions/override/target/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandPermissions.swift#L14)

## DiscordApplicationCommandPermissions.Override.target(in:)

```swift
func target(in guild: GuildID) -> Target
```

Interprets the target in its containing guild, including the all-channels constant.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandpermissions/override/target%28in%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandPermissions.swift#L35)

## DiscordApplicationCommandPermissions.Override.Target.allChannels

```swift
case allChannels
```

Discord represents all channels with the guild ID minus one.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandpermissions/override/target/allchannels/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandPermissions.swift#L22)

## DiscordApplicationCommandPermissions.Override.Target.channel(_:)

```swift
case channel(ChannelID)
```

A specific channel.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandpermissions/override/target/channel%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandPermissions.swift#L20)

## DiscordApplicationCommandPermissions.Override.Target.role(_:)

```swift
case role(RoleID)
```

The guild's everyone role is represented by the guild ID.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandpermissions/override/target/role%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandPermissions.swift#L16)

## DiscordApplicationCommandPermissions.Override.Target.unknown(type:id:)

```swift
case unknown(type: Int, id: UInt64)
```

An unrecognized target type and the raw ID.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandpermissions/override/target/unknown%28type%3Aid%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandPermissions.swift#L24)

## DiscordApplicationCommandPermissions.Override.Target.user(_:)

```swift
case user(UserID)
```

A specific user.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandpermissions/override/target/user%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandPermissions.swift#L18)

## DiscordApplicationCommandPermissions.Override.type

```swift
let type: Int
```

The original numeric override type.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandpermissions/override/type/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandPermissions.swift#L30)

## DiscordApplicationCommandPermissions.permissions

```swift
let permissions: [Override]
```

Permission overrides supplied by Discord.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandpermissions/permissions/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandPermissions.swift#L62)

## DiscordApplicationCommandPermissions.Target

```swift
enum Target
```

The owner of a permission entry set within the application.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandpermissions/target-swift.enum/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandPermissions.swift#L4)

## DiscordApplicationCommandPermissions.Target.application(_:)

```swift
case application(ApplicationID)
```

Defaults inherited by commands without their own permission overrides.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandpermissions/target-swift.enum/application%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandPermissions.swift#L6)

## DiscordApplicationCommandPermissions.Target.command(_:)

```swift
case command(ApplicationCommandID)
```

Overrides specific to a registered command.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandpermissions/target-swift.enum/command%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandPermissions.swift#L8)

## DiscordApplicationCommandPermissions.target

```swift
var target: Target { get }
```

Whether the overrides apply to one command or to the application's defaults.

[DocC](/reference/v0.5.0/documentation/silicord/discordapplicationcommandpermissions/target-swift.property/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Commands/DiscordApplicationCommandPermissions.swift#L58)
