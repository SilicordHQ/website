# DiscordInteractionConfiguration

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

[API catalog](/reference/v0.5.0/markdown/index.md) · [Type in DocC](/reference/v0.5.0/documentation/silicord/discordinteractionconfiguration/)

## DiscordInteractionConfiguration

```swift
struct DiscordInteractionConfiguration
```

Per-run limits for interaction execution. The pending queues never block the Gateway.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionconfiguration/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L62)

## DiscordInteractionConfiguration.autocompleteWorkers

```swift
let autocompleteWorkers: Int
```

Concurrent autocomplete handlers, separate from commands. Default: 2.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionconfiguration/autocompleteworkers/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L72)

## DiscordInteractionConfiguration.commandWorkers

```swift
let commandWorkers: Int
```

Concurrent command handlers. Default: 4.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionconfiguration/commandworkers/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L70)

## DiscordInteractionConfiguration.deduplicationCapacity

```swift
let deduplicationCapacity: Int
```

Recently seen application and interaction ID pairs. Default: 4,096.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionconfiguration/deduplicationcapacity/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L78)

## DiscordInteractionConfiguration.deduplicationWindow

```swift
let deduplicationWindow: Duration
```

How long to track a receipt after it enters the private ingress. Default: 30 seconds.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionconfiguration/deduplicationwindow/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L80)

## DiscordInteractionConfiguration.init(pendingCommands:pendingAutocomplete:pendingRejections:commandWorkers:autocompleteWorkers:webhookOperations:retainedCommands:deduplicationCapacity:deduplicationWindow:minimumAcknowledgmentBudget:)

```swift
init(pendingCommands: Int = 32, pendingAutocomplete: Int = 8, pendingRejections: Int = 8, commandWorkers: Int = 4, autocompleteWorkers: Int = 2, webhookOperations: Int = 8, retainedCommands: Int = 1_024, deduplicationCapacity: Int = 4_096, deduplicationWindow: Duration = .seconds(30), minimumAcknowledgmentBudget: Duration = .milliseconds(750))
```

Queue sizes must be in 1...256, state capacities in 1...65,536, and the
deduplication window between 3 seconds and 15 minutes. Worker and webhook
limits must be positive and total at most 16 with the rejection worker, reserving callback capacity.
The minimum handler budget must be below the 2.25-second callback ceiling.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionconfiguration/init%28pendingcommands%3Apendingautocomplete%3Apendingrejections%3Acommandworkers%3Aautocompleteworkers%3Awebhookoperations%3Aretainedcommands%3Adeduplicationcapacity%3Adeduplicationwindow%3Aminimumacknowledgmentbudget%3A%29/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L88)

## DiscordInteractionConfiguration.minimumAcknowledgmentBudget

```swift
let minimumAcknowledgmentBudget: Duration
```

Minimum local acknowledgment budget remaining before starting a handler. Default: 750 ms.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionconfiguration/minimumacknowledgmentbudget/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L82)

## DiscordInteractionConfiguration.pendingAutocomplete

```swift
let pendingAutocomplete: Int
```

Queued autocomplete requests. Default: 8.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionconfiguration/pendingautocomplete/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L66)

## DiscordInteractionConfiguration.pendingCommands

```swift
let pendingCommands: Int
```

Queued commands, excluding active workers. Default: 32.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionconfiguration/pendingcommands/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L64)

## DiscordInteractionConfiguration.pendingRejections

```swift
let pendingRejections: Int
```

Queued best-effort rejection responses, serviced by one dedicated worker. Default: 8.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionconfiguration/pendingrejections/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L68)

## DiscordInteractionConfiguration.retainedCommands

```swift
let retainedCommands: Int
```

Command response states retained for original and follow-up operations. Default: 1,024.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionconfiguration/retainedcommands/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L76)

## DiscordInteractionConfiguration.webhookOperations

```swift
let webhookOperations: Int
```

Concurrent original and follow-up webhook operations, apart from initial callbacks. Default: 8.

[DocC](/reference/v0.5.0/documentation/silicord/discordinteractionconfiguration/webhookoperations/) · [Source](https://github.com/SilicordHQ/silicord/blob/f6c095426d717f9044f0deecb4c5dbc91ccc6904/Sources/Silicord/Interactions/DiscordInteractionExecution.swift#L74)
