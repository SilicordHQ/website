---
title: Gateway
description: Observe Discord events and handle the lifetime of a single Gateway connection.
sidebar:
  order: 2
---

Request only the Gateway intents your bot needs. `DiscordClient.withEvents` is the scoped entry point for observation; it shuts down the Gateway when its consumer returns or throws. A consumer must cooperate with cancellation.

With manual `start()` and `shutdown()`, starting is not the same as receiving READY, and ending iteration does not stop the connection. The event stream is single-consumer and bounded. Check for local drops if you maintain derived state; Discord Resume cannot recover events dropped by the local buffer.

This release supports one unsharded Gateway connection using uncompressed JSON. See the [tagged Gateway usage notes](https://github.com/itssuross/silicord/blob/v0.3.0/README.md#gateway) for supported dispatches and recovery behavior.
