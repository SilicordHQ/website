---
title: Performance and verification
description: Read Silicord v0.3.0 release evidence and the limits of its local and live tests.
sidebar:
  order: 2
---

The [v0.3.0 verification record](https://github.com/itssuross/silicord/blob/v0.3.0/Docs/ReleaseVerification.md#v030-verification) records offline correctness tests, sanitizer and stress runs, fixture measurements, and dedicated-guild checks. It describes the framework release, not tests run by this website.

Fixture measurements describe local workloads, not Discord network throughput or production latency. Live checks did not cover global deployment or induced failures. See the linked record for workloads, results, and limitations.

## Website examples

The Swift examples on this site were compiled in an independent SwiftPM consumer using Swift 6.4.4 on arm64 macOS 26.7.5. The consumer resolved the published v0.3.0 tag to `ac74bcd4f06e9d5569d4e934052e25fabe6ef2d3` and targeted macOS 26.6. Both tagged bot executables also built. These checks did not run the examples against Discord or test a macOS 26.6 runtime.
