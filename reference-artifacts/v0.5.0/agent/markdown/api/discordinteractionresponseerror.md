# DiscordInteractionResponseError

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordinteractionresponseerror/)

## DiscordInteractionResponseError

```swift
enum DiscordInteractionResponseError
```

A response failure that does not include credentials, request URLs, or server text.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionresponseerror/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L22)

## DiscordInteractionResponseError.acknowledgmentDeadlineExceeded

```swift
case acknowledgmentDeadlineExceeded
```

No callback can be started within the local acknowledgment deadline.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionresponseerror/acknowledgmentdeadlineexceeded/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L28)

## DiscordInteractionResponseError.acknowledgmentInFlight

```swift
case acknowledgmentInFlight
```

Another initial response is in progress.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionresponseerror/acknowledgmentinflight/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L36)

## DiscordInteractionResponseError.alreadyAcknowledged

```swift
case alreadyAcknowledged
```

A previous initial response received HTTP success.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionresponseerror/alreadyacknowledged/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L38)

## DiscordInteractionResponseError.deferredReplyRequiresText

```swift
case deferredReplyRequiresText
```

Completing a deferred response with the text API requires nonempty text.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionresponseerror/deferredreplyrequirestext/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L44)

## DiscordInteractionResponseError.encodingFailed

```swift
case encodingFailed
```

The request body could not be encoded.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionresponseerror/encodingfailed/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L50)

## DiscordInteractionResponseError.followUpCapacityReached

```swift
case followUpCapacityReached
```

Confirmed, pending, or possibly transmitted writes occupy the local follow-up budget.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionresponseerror/followupcapacityreached/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L54)

## DiscordInteractionResponseError.followUpLimitReached

```swift
case followUpLimitReached
```

Discord reported that no further follow-ups can be created.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionresponseerror/followuplimitreached/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L52)

## DiscordInteractionResponseError.invalidChoices

```swift
case invalidChoices
```

Choices did not match the focused option type or exceeded Discord's limits.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionresponseerror/invalidchoices/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L48)

## DiscordInteractionResponseError.invalidCredential

```swift
case invalidCredential
```

Discord rejected the interaction or webhook credential, or the credential could not be used.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionresponseerror/invalidcredential/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L32)

## DiscordInteractionResponseError.invalidText

```swift
case invalidText
```

The text is empty or exceeds Discord's 2,000 character limit.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionresponseerror/invalidtext/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L46)

## DiscordInteractionResponseError.notAcknowledged

```swift
case notAcknowledged
```

The command has not been acknowledged.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionresponseerror/notacknowledged/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L34)

## DiscordInteractionResponseError.notSent

```swift
case notSent
```

The request did not reach the transport's point of possible transmission.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionresponseerror/notsent/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L56)

## DiscordInteractionResponseError.originalMutationInFlight

```swift
case originalMutationInFlight
```

An original response edit or deletion is in progress.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionresponseerror/originalmutationinflight/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L40)

## DiscordInteractionResponseError.originalNotCompleted

```swift
case originalNotCompleted
```

Follow-up creation requires a known completed original response after deferral.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionresponseerror/originalnotcompleted/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L42)

## DiscordInteractionResponseError.outcomeUnknown(statusCode:code:)

```swift
case outcomeUnknown(statusCode: Int?, code: Int?)
```

The request may have taken effect. Do not repeat a non-idempotent operation blindly.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionresponseerror/outcomeunknown%28statuscode%3Acode%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L62)

## DiscordInteractionResponseError.overloaded

```swift
case overloaded
```

The local response owner reached its bounded capacity.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionresponseerror/overloaded/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L26)

## DiscordInteractionResponseError.rateLimited(retryAfter:scope:)

```swift
case rateLimited(retryAfter: Double?, scope: DiscordRateLimitScope?)
```

Discord rate-limited the request and no further retry was possible.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionresponseerror/ratelimited%28retryafter%3Ascope%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L58)

## DiscordInteractionResponseError.rejected(statusCode:code:)

```swift
case rejected(statusCode: Int, code: Int?)
```

Discord definitively rejected the request.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionresponseerror/rejected%28statuscode%3Acode%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L60)

## DiscordInteractionResponseError.responseDecodingFailed

```swift
case responseDecodingFailed
```

HTTP reported success, but the expected message or callback body was absent or invalid.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionresponseerror/responsedecodingfailed/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L64)

## DiscordInteractionResponseError.tokenExpired

```swift
case tokenExpired
```

The local interaction token lifetime elapsed.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionresponseerror/tokenexpired/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L30)

## DiscordInteractionResponseError.unavailable

```swift
case unavailable
```

The response owner shut down or the capability is no longer active.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionresponseerror/unavailable/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionResponder.swift#L24)
