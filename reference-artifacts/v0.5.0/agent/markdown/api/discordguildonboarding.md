# DiscordGuildOnboarding

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordguildonboarding/)

## DiscordGuildOnboarding

```swift
struct DiscordGuildOnboarding
```

The configuration returned by Get Guild Onboarding.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildonboarding/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMetadata.swift#L92)

## DiscordGuildOnboarding.defaultChannelIDs

```swift
let defaultChannelIDs: [ChannelID]
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildonboarding/defaultchannelids/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMetadata.swift#L142)

## DiscordGuildOnboarding.guildID

```swift
let guildID: GuildID
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildonboarding/guildid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMetadata.swift#L140)

## DiscordGuildOnboarding.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildonboarding/init%28from%3A%29/)

## DiscordGuildOnboarding.isEnabled

```swift
let isEnabled: Bool
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildonboarding/isenabled/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMetadata.swift#L143)

## DiscordGuildOnboarding.mode

```swift
let mode: Int
```

The numeric onboarding mode, including unrecognized values.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildonboarding/mode/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMetadata.swift#L145)

## DiscordGuildOnboarding.Prompt

```swift
struct Prompt
```

A question presented during onboarding or channel and role customization.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildonboarding/prompt/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMetadata.swift#L94)

## DiscordGuildOnboarding.Prompt.id

```swift
let id: GuildOnboardingPromptID
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildonboarding/prompt/id/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMetadata.swift#L123)

## DiscordGuildOnboarding.Prompt.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildonboarding/prompt/init%28from%3A%29/)

## DiscordGuildOnboarding.Prompt.isInOnboarding

```swift
let isInOnboarding: Bool
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildonboarding/prompt/isinonboarding/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMetadata.swift#L130)

## DiscordGuildOnboarding.Prompt.isRequired

```swift
let isRequired: Bool
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildonboarding/prompt/isrequired/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMetadata.swift#L129)

## DiscordGuildOnboarding.Prompt.isSingleSelect

```swift
let isSingleSelect: Bool
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildonboarding/prompt/issingleselect/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMetadata.swift#L128)

## DiscordGuildOnboarding.Prompt.Option

```swift
struct Option
```

A selectable answer and the channels and roles it grants.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildonboarding/prompt/option/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMetadata.swift#L96)

## DiscordGuildOnboarding.Prompt.Option.channelIDs

```swift
let channelIDs: [ChannelID]
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildonboarding/prompt/option/channelids/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMetadata.swift#L112)

## DiscordGuildOnboarding.Prompt.Option.description

```swift
let description: String
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildonboarding/prompt/option/description/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMetadata.swift#L111)

## DiscordGuildOnboarding.Prompt.Option.emoji

```swift
let emoji: Emoji?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildonboarding/prompt/option/emoji-swift.property/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMetadata.swift#L114)

## DiscordGuildOnboarding.Prompt.Option.Emoji

```swift
struct Emoji
```

A custom or Unicode emoji used to display the option.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildonboarding/prompt/option/emoji-swift.struct/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMetadata.swift#L98)

## DiscordGuildOnboarding.Prompt.Option.Emoji.id

```swift
let id: EmojiID?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildonboarding/prompt/option/emoji-swift.struct/id/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMetadata.swift#L99)

## DiscordGuildOnboarding.Prompt.Option.Emoji.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildonboarding/prompt/option/emoji-swift.struct/init%28from%3A%29/)

## DiscordGuildOnboarding.Prompt.Option.Emoji.isAnimated

```swift
let isAnimated: Bool?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildonboarding/prompt/option/emoji-swift.struct/isanimated/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMetadata.swift#L101)

## DiscordGuildOnboarding.Prompt.Option.Emoji.name

```swift
let name: String?
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildonboarding/prompt/option/emoji-swift.struct/name/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMetadata.swift#L100)

## DiscordGuildOnboarding.Prompt.Option.id

```swift
let id: GuildOnboardingOptionID
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildonboarding/prompt/option/id/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMetadata.swift#L109)

## DiscordGuildOnboarding.Prompt.Option.init(from:)

```swift
init(from decoder: any Decoder) throws
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildonboarding/prompt/option/init%28from%3A%29/)

## DiscordGuildOnboarding.Prompt.Option.roleIDs

```swift
let roleIDs: [RoleID]
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildonboarding/prompt/option/roleids/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMetadata.swift#L113)

## DiscordGuildOnboarding.Prompt.Option.title

```swift
let title: String
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildonboarding/prompt/option/title/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMetadata.swift#L110)

## DiscordGuildOnboarding.Prompt.options

```swift
let options: [Option]
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildonboarding/prompt/options/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMetadata.swift#L127)

## DiscordGuildOnboarding.Prompt.title

```swift
let title: String
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildonboarding/prompt/title/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMetadata.swift#L124)

## DiscordGuildOnboarding.Prompt.type

```swift
let type: Int
```

The numeric prompt type, including unrecognized values.

[DocC](/reference/v0.5.0/documentation/silicord/discordguildonboarding/prompt/type/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMetadata.swift#L126)

## DiscordGuildOnboarding.prompts

```swift
let prompts: [Prompt]
```

[DocC](/reference/v0.5.0/documentation/silicord/discordguildonboarding/prompts/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordGuildMetadata.swift#L141)
