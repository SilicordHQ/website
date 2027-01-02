# DiscordInteractionDiagnostic

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordinteractiondiagnostic/)

## DiscordInteractionDiagnostic

```swift
struct DiscordInteractionDiagnostic
```

A token-free diagnostic. Does not include user errors, argument values, or server text.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractiondiagnostic/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L143)

## DiscordInteractionDiagnostic.applicationID

```swift
let applicationID: ApplicationID?
```

The receiving application, if known.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractiondiagnostic/applicationid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L173)

## DiscordInteractionDiagnostic.commandID

```swift
let commandID: ApplicationCommandID?
```

The registered command, if known.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractiondiagnostic/commandid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L177)

## DiscordInteractionDiagnostic.interactionID

```swift
let interactionID: InteractionID?
```

The interaction, if known.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractiondiagnostic/interactionid/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L175)

## DiscordInteractionDiagnostic.Kind

```swift
enum Kind
```

The stage and result of the failed or rejected operation.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractiondiagnostic/kind-swift.enum/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L145)

## DiscordInteractionDiagnostic.Kind.deduplicationFull

```swift
case deduplicationFull
```

No more identities could be tracked without evicting an unexpired identity.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractiondiagnostic/kind-swift.enum/deduplicationfull/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L151)

## DiscordInteractionDiagnostic.Kind.deferralFailed

```swift
case deferralFailed
```

An automatic defer was not confirmed. The command handler was not started.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractiondiagnostic/kind-swift.enum/deferralfailed/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L165)

## DiscordInteractionDiagnostic.Kind.duplicate

```swift
case duplicate
```

A replay matched a tracked identity.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractiondiagnostic/kind-swift.enum/duplicate/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L149)

## DiscordInteractionDiagnostic.Kind.expired

```swift
case expired
```

There was too little time to start a handler safely.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractiondiagnostic/kind-swift.enum/expired/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L155)

## DiscordInteractionDiagnostic.Kind.handlerCancelled

```swift
case handlerCancelled
```

The handler threw cancellation while the interaction scope was still running.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractiondiagnostic/kind-swift.enum/handlercancelled/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L161)

## DiscordInteractionDiagnostic.Kind.handlerDidNotAcknowledge

```swift
case handlerDidNotAcknowledge
```

A handler returned without starting a response.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractiondiagnostic/kind-swift.enum/handlerdidnotacknowledge/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L163)

## DiscordInteractionDiagnostic.Kind.handlerFailed

```swift
case handlerFailed
```

The handler threw. The error itself is deliberately omitted.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractiondiagnostic/kind-swift.enum/handlerfailed/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L159)

## DiscordInteractionDiagnostic.Kind.malformed

```swift
case malformed
```

The decoded interaction could not be executed.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractiondiagnostic/kind-swift.enum/malformed/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L147)

## DiscordInteractionDiagnostic.Kind.missed

```swift
case missed
```

No fallback was possible or an attempted fallback did not receive confirmation.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractiondiagnostic/kind-swift.enum/missed/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L167)

## DiscordInteractionDiagnostic.Kind.overloaded

```swift
case overloaded
```

An execution queue or response-state limit was reached.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractiondiagnostic/kind-swift.enum/overloaded/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L153)

## DiscordInteractionDiagnostic.Kind.rejected(_:)

```swift
case rejected(DiscordInteractionRejection)
```

The invocation failed routing or argument validation.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractiondiagnostic/kind-swift.enum/rejected%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L157)

## DiscordInteractionDiagnostic.kind

```swift
let kind: Kind
```

The sanitized result.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractiondiagnostic/kind-swift.property/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L171)

## DiscordInteractionDiagnostic.sequence

```swift
let sequence: Int64
```

The Gateway sequence of this receipt.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractiondiagnostic/sequence/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L179)
