---
title: Commands and interactions
description: Register Discord application commands and run Gateway interaction handlers separately.
sidebar:
  order: 3
---

Application commands are registered with Discord before they can be invoked. Silicord v0.3.0 supports slash, user, and message commands. Registration uses the application ID, not the bot user's ID, and can target a guild or the global scope.

Use `DiscordClient.withInteractions` to execute handlers with typed responders. Starting or reconnecting the Gateway does not deploy commands. `withEvents` only observes interactions and cannot provide a responder.

Use a dedicated test guild when trying the [slash command example](/guides/examples/#slash-commands). The [tagged interaction notes](https://github.com/itssuross/silicord/blob/v0.3.0/README.md#execute-interactions) describe routing, response deadlines, and shutdown. Execution is Gateway-only and does not cover component or modal responses.
