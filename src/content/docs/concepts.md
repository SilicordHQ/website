---
title: Core concepts
description: Understand Silicord's identifiers, REST client, and Gateway connection lifecycle.
---

Silicord uses typed Discord Snowflake identifiers. A `ChannelID` and a `GuildID` represent different resources even though Discord encodes both as Snowflakes.

`DiscordClient` combines a bot-authenticated [REST client](/guides/rest/) and one [Gateway connection](/guides/gateway/). Use REST for requests such as fetching a channel or sending a message. Use the Gateway for Discord events.

REST and Gateway have different lifetimes. The Gateway is single-use; to open another connection after shutdown, create a new client. You can reuse the REST client, which remains usable after Gateway shutdown.

Observing Gateway events and executing [interaction handlers](/guides/interactions/) are separate operations. Choose the entry point that matches your bot.
