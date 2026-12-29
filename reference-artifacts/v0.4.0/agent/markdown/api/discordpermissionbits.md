# DiscordPermissionBits

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordpermissionbits/)

## DiscordPermissionBits

```swift
struct DiscordPermissionBits
```

A lossless decimal Discord permission bitset, without a fixed numeric width.

[DocC](/reference/v0.4.0/documentation/silicord/discordpermissionbits/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Commands/DiscordApplicationCommandPatch.swift#L36)

## DiscordPermissionBits.description

```swift
let description: String
```

The decimal digits exactly as supplied, without conversion to a fixed-width integer.

[DocC](/reference/v0.4.0/documentation/silicord/discordpermissionbits/description/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Commands/DiscordApplicationCommandPatch.swift#L38)

## DiscordPermissionBits.encode(to:)

```swift
func encode(to encoder: any Encoder) throws
```

Encodes the bitset as a decimal string, not a JSON number.

[DocC](/reference/v0.4.0/documentation/silicord/discordpermissionbits/encode%28to%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Commands/DiscordApplicationCommandPatch.swift#L56)

## DiscordPermissionBits.init(_:)

```swift
init?(_ description: String)
```

Accepts nonempty ASCII decimal digits. Rejects signs, whitespace, and non-decimal characters.

[DocC](/reference/v0.4.0/documentation/silicord/discordpermissionbits/init%28_%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Commands/DiscordApplicationCommandPatch.swift#L41)

## DiscordPermissionBits.init(from:)

```swift
init(from decoder: any Decoder) throws
```

Decodes the decimal string representation used by Discord.

[DocC](/reference/v0.4.0/documentation/silicord/discordpermissionbits/init%28from%3A%29/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/Commands/DiscordApplicationCommandPatch.swift#L47)
