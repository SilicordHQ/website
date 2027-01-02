---
title: Installation
description: Set up a SwiftPM executable that depends on Silicord v0.5.0.
---

Silicord [v0.5.0](https://github.com/SilicordHQ/silicord/releases/tag/v0.5.0) requires an Apple Silicon Mac (arm64), macOS 26.6 or later, and an Xcode toolchain with Swift 6.4 or later. Use a native arm64 shell, not an Intel toolchain running under Rosetta.

```sh
uname -m
sw_vers -productVersion
swift --version
```

## Add Silicord to your package

For a new bot, create a directory with the following `Package.swift` and a Swift source file under `Sources/MyBot/`. For an existing package, set its macOS deployment target to 26.6 or later, add the package dependency, and add the `Silicord` library product to the target that imports it.

```swift title="Package.swift"
// swift-tools-version: 6.4

import PackageDescription

let package = Package(
    name: "MyBot",
    platforms: [.macOS("26.6")],
    dependencies: [
        .package(
            url: "https://github.com/SilicordHQ/silicord.git",
            exact: "0.5.0"
        )
    ],
    targets: [
        .executableTarget(
            name: "MyBot",
            dependencies: [.product(name: "Silicord", package: "silicord")]
        )
    ]
)
```

Use the [read-only REST example](/guides/rest/#read-only-example) as an entry point, or add `import Silicord` to your existing target. Run `swift build` from your package root. Resolving the package fetches source from GitHub; compiling does not contact Discord or require a bot token.

## Choose your next step

- [Set up a Discord test application](/bot-setup/) before calling the API.
- [Run the tagged examples](/guides/examples/) to try a bot without creating your own Swift package. Those executables belong to the framework checkout, not your consumer package.
- [Send and edit rich messages](/guides/rich-messages/) in your package once you can connect to the test application.
