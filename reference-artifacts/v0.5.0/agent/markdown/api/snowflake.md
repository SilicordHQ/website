# Snowflake

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/snowflake/)

## Snowflake

```swift
struct Snowflake<Kind>
```

An unsigned 64-bit Discord identifier scoped to a resource kind.

Use a resource alias such as ``UserID`` or ``GuildID`` to prevent mixing IDs.
The raw value identifies neither the kind nor whether the resource exists.

`Codable` uses a single decimal string, not a number or keyed object, matching
the representation of Discord-generated IDs in JSON.

[DocC](/reference/v0.5.0/documentation/silicord/snowflake/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Snowflake.swift#L10)

## Snowflake.creationDate

```swift
var creationDate: Date { get }
```

The encoded creation time as a Foundation date.

Use ``creationTimestampMilliseconds`` for exact integer arithmetic.

[DocC](/reference/v0.5.0/documentation/silicord/snowflake/creationdate/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Snowflake.swift#L48)

## Snowflake.creationTimestampMilliseconds

```swift
var creationTimestampMilliseconds: UInt64 { get }
```

The creation timestamp encoded in the ID, in exact milliseconds since the Unix epoch.

Discord stores milliseconds since 2015-01-01T00:00:00Z in the upper 42 bits.
See the [Discord Snowflake reference](https://docs.discord.com/developers/reference#snowflakes).

[DocC](/reference/v0.5.0/documentation/silicord/snowflake/creationtimestampmilliseconds/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Snowflake.swift#L40)

## Snowflake.description

```swift
var description: String { get }
```

The decimal representation without leading zeros, except for `"0"` itself.

[DocC](/reference/v0.5.0/documentation/silicord/snowflake/description/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Snowflake.swift#L32)

## Snowflake.encode(to:)

```swift
func encode(to encoder: any Encoder) throws
```

Encodes the identifier as a single canonical decimal string.

[DocC](/reference/v0.5.0/documentation/silicord/snowflake/encode%28to%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Snowflake.swift#L66)

## Snowflake.init(_:)

```swift
init?(_ description: String)
```

Parses a nonempty string of ASCII decimal digits as an unsigned 64-bit value.

Leading zeros are accepted. Signs, whitespace, other characters, and values
above `UInt64.max` return `nil`.

[DocC](/reference/v0.5.0/documentation/silicord/snowflake/init%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Snowflake.swift#L23)

## Snowflake.init(from:)

```swift
init(from decoder: any Decoder) throws
```

Decodes a decimal string. Numeric values and invalid strings are rejected.

[DocC](/reference/v0.5.0/documentation/silicord/snowflake/init%28from%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Snowflake.swift#L53)

## Snowflake.init(rawValue:)

```swift
init(rawValue: UInt64)
```

Creates an identifier from any unsigned 64-bit value.

[DocC](/reference/v0.5.0/documentation/silicord/snowflake/init%28rawvalue%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Snowflake.swift#L15)

## Snowflake.rawValue

```swift
let rawValue: UInt64
```

The full unsigned value, including the timestamp and lower identifier bits.

[DocC](/reference/v0.5.0/documentation/silicord/snowflake/rawvalue/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Snowflake.swift#L12)
