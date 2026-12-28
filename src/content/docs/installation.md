---
title: Installation
description: Add Silicord v0.3.0 to a Swift package on Apple Silicon.
---

## Requirements

Use Apple Silicon (arm64), macOS 26.6 or later, and an Xcode toolchain with Swift 6.4 or later. Set the deployment target of your Swift package to macOS 26.6 or later.

## Add the package

In `Package.swift`, include Silicord in the package's `dependencies` array:

```swift title="Package.swift"
.package(
    url: "https://github.com/itssuross/silicord.git",
    exact: "0.3.0"
)
```

Add the library product to your bot target's `dependencies` array:

```swift title="Package.swift"
.product(name: "Silicord", package: "silicord")
```

Add `import Silicord` to a Swift source file in that target and run `swift build` from your package root. Building does not require a Discord token.

To see the library work before writing your own bot, [run the tagged ping bot](/guides/examples/#ping-bot). For the client lifecycle and API boundaries, read [Core concepts](/concepts/).
