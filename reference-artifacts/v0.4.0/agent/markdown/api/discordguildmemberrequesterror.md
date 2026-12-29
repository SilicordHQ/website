# DiscordGuildMemberRequestError

Silicord v0.4.0 · [release source](https://github.com/itssuross/silicord/tree/51109908a048833a21a028fd79ecbb7cf58205e4) · [Swift DocC](/reference/v0.4.0/documentation/silicord/)

[API catalog](/reference/v0.4.0/markdown/index.md) · [Type in DocC](/reference/v0.4.0/documentation/silicord/discordguildmemberrequesterror/)

## DiscordGuildMemberRequestError

```swift
enum DiscordGuildMemberRequestError
```

Local validation failures for guild member requests.

[DocC](/reference/v0.4.0/documentation/silicord/discordguildmemberrequesterror/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordGuildMemberEdit.swift#L68)

## DiscordGuildMemberRequestError.invalidLimit

```swift
case invalidLimit
```

Member list and search limits must be in 1...1000.

[DocC](/reference/v0.4.0/documentation/silicord/discordguildmemberrequesterror/invalidlimit/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordGuildMemberEdit.swift#L70)

## DiscordGuildMemberRequestError.invalidNickname

```swift
case invalidNickname
```

A nickname cannot exceed 32 characters.

[DocC](/reference/v0.4.0/documentation/silicord/discordguildmemberrequesterror/invalidnickname/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordGuildMemberEdit.swift#L74)

## DiscordGuildMemberRequestError.invalidQuery

```swift
case invalidQuery
```

A search query must have 1...100 characters.

[DocC](/reference/v0.4.0/documentation/silicord/discordguildmemberrequesterror/invalidquery/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordGuildMemberEdit.swift#L72)

## DiscordGuildMemberRequestError.invalidRoles

```swift
case invalidRoles
```

A replacement role list must have at most 350 distinct role IDs.

[DocC](/reference/v0.4.0/documentation/silicord/discordguildmemberrequesterror/invalidroles/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordGuildMemberEdit.swift#L76)

## DiscordGuildMemberRequestError.invalidTimeout

```swift
case invalidTimeout
```

A timeout must be finite and no more than 28 days beyond the local clock.

[DocC](/reference/v0.4.0/documentation/silicord/discordguildmemberrequesterror/invalidtimeout/) · [Source](https://github.com/itssuross/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Sources/Silicord/REST/DiscordGuildMemberEdit.swift#L78)
