---
title: Documentation
description: Install Silicord v0.4.0, run a bot, or find guides and API source.
---

These docs cover Silicord [v0.4.0](/project/releases/). Silicord is pre-1.0; check the release notes before upgrading across minor versions.

## Getting started

- [Install with SwiftPM](/installation/) in your own package.
- [Set up a Discord test application](/bot-setup/) with just the access the examples need.
- [Run the ping bot and slash command examples](/guides/examples/) from the tagged source without writing a bot first.

## Fundamentals and guides

- [Core concepts](/concepts/) explains identifiers, client responsibilities, and connection lifecycle. [Architecture](/architecture/) follows requests, dispatches, and interaction responses through the implementation.
- [REST](/guides/rest/) covers requests and rate-limit coordination. [Gateway](/guides/gateway/) covers event streams and intents. [Guild resources and threads](/guides/guild-resources/) explains the new resource operations.
- [Commands and interactions](/guides/interactions/) explains when to register commands and which entry point runs handlers. The [slash command example](/guides/examples/#slash-commands) shows deployment and execution separately. [Interaction responses](/guides/interaction-responses/) covers autocomplete, deferral, and failure handling.

## API reference and project information

- [API reference](/reference/) links to the versioned Swift DocC, Markdown references, and tagged source.
- [Versions and changelog](/project/releases/) and [release verification](/project/verification/) describe what shipped and how it was tested. Check the [support limits](/project/releases/#support-limits) for your use case.
- [Contributing](/project/contributing/) directs documentation and framework changes to the right repositories.
