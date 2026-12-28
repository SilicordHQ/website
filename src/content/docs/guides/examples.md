---
title: Examples
description: Find the ping bot and slash command examples from Silicord v0.3.0.
---

Run the examples from a checkout of the framework's [v0.3.0 tag](https://github.com/itssuross/silicord/tree/v0.3.0), not from the website repository.

## Ping bot

The [ping bot example](https://github.com/itssuross/silicord/tree/v0.3.0/Sources/SilicordPingBot) observes eligible `!ping` messages in one configured channel and replies using REST. Follow the [test channel, environment, and intent setup](https://github.com/itssuross/silicord/blob/v0.3.0/README.md#run-the-ping-bot), then run this from the framework checkout:

```sh
swift run silicord-ping-bot
```

Send `!ping` as a user in the configured channel and look for `pong`. Stop the example with Ctrl-C.

## Slash commands

The [slash command example](https://github.com/itssuross/silicord/tree/v0.3.0/Sources/SilicordSlashBot) separates guild command deployment from handler execution. Follow the [test guild setup](https://github.com/itssuross/silicord/blob/v0.3.0/README.md#run-the-slash-command-example).

```sh
swift run silicord-slash-bot --deploy
swift run silicord-slash-bot --run
```

The first command upserts test guild commands. The second reads existing registrations and runs handlers without deploying. Supply credentials through the example process environment, never through the website.
