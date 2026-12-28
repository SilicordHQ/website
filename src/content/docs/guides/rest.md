---
title: REST
description: Choose a REST client and understand the scope of Silicord's typed Discord API.
sidebar:
  order: 1
---

Use one `DiscordRESTClient` per bot token so requests share rate-limit state. Coordination does not span processes. If you already use `DiscordClient`, its `rest` property exposes the REST client.

The typed API includes bot identity, channel lookup, message operations, reactions, and guild and application emoji operations. Discord enforces permissions for each operation.

For operations without typed helpers, v0.3.0 provides `DiscordRoute` and the client's `send` and `decode` methods. See the [tagged REST usage notes](https://github.com/itssuross/silicord/blob/v0.3.0/README.md#rest) for route construction and major parameters.
