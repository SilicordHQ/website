# DiscordRESTError

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordresterror/)

## DiscordRESTError

```swift
enum DiscordRESTError
```

A local REST failure. Non-successful HTTP responses instead throw ``DiscordAPIError``.

[DocC](/reference/v0.5.0/documentation/silicord/discordresterror/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTError.swift#L37)

## DiscordRESTError.authenticationRejected

```swift
case authenticationRejected
```

An HTTP 401 disabled this client. Use a new client with valid credentials.

[DocC](/reference/v0.5.0/documentation/silicord/discordresterror/authenticationrejected/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTError.swift#L55)

## DiscordRESTError.decodingFailed

```swift
case decodingFailed
```

A successful response body could not be decoded as the requested type.

[DocC](/reference/v0.5.0/documentation/silicord/discordresterror/decodingfailed/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTError.swift#L53)

## DiscordRESTError.emptyResponse

```swift
case emptyResponse
```

A JSON response was requested but the successful response body was empty.

[DocC](/reference/v0.5.0/documentation/silicord/discordresterror/emptyresponse/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTError.swift#L51)

## DiscordRESTError.encodingFailed

```swift
case encodingFailed
```

The body could not be encoded as JSON.

[DocC](/reference/v0.5.0/documentation/silicord/discordresterror/encodingfailed/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTError.swift#L45)

## DiscordRESTError.invalidBody

```swift
case invalidBody
```

The media type is missing or unsafe for use in an HTTP header.

[DocC](/reference/v0.5.0/documentation/silicord/discordresterror/invalidbody/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTError.swift#L43)

## DiscordRESTError.invalidRoute

```swift
case invalidRoute
```

The route contains a missing or unsafe component.

[DocC](/reference/v0.5.0/documentation/silicord/discordresterror/invalidroute/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTError.swift#L41)

## DiscordRESTError.invalidToken

```swift
case invalidToken
```

The bot token is empty or unsafe for use in an HTTP header.

[DocC](/reference/v0.5.0/documentation/silicord/discordresterror/invalidtoken/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTError.swift#L39)

## DiscordRESTError.nonHTTPResponse

```swift
case nonHTTPResponse
```

The transport did not return an HTTP response.

[DocC](/reference/v0.5.0/documentation/silicord/discordresterror/nonhttpresponse/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTError.swift#L49)

## DiscordRESTError.overloaded

```swift
case overloaded
```

The client reached its local queue or rate-limit state capacity.

[DocC](/reference/v0.5.0/documentation/silicord/discordresterror/overloaded/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTError.swift#L57)

## DiscordRESTError.transportFailure(_:)

```swift
case transportFailure(URLError.Code?)
```

The request could not complete. Only the URL error code, if available, is retained.

[DocC](/reference/v0.5.0/documentation/silicord/discordresterror/transportfailure%28_%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/REST/DiscordRESTError.swift#L47)
