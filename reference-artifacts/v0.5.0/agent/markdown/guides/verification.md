# Performance and verification

Silicord v0.5.0 · [release source](https://github.com/SilicordHQ/silicord/tree/f6c095426d717f9044f0deecb4c5dbc91ccc6904) · [Swift DocC](/reference/v0.5.0/documentation/silicord/)

## v0.5.0 release evidence

The [qualification record](https://github.com/SilicordHQ/silicord/blob/v0.5.0/Docs/ReleaseVerification.md#v050-qualification-missions-036-and-037) covers 301 offline tests in each of debug, release, AddressSanitizer and ThreadSanitizer. A dedicated Discord guild verified rich messages, ephemeral replies, embed-only deferred completion, distinct follow-ups and cleanup. The host ran macOS 27.3.1 and Swift 6.4.4. The macOS 26.6 target was checked at build time only.

Median decode times on the same Apple M4, in microseconds per message:

| Fixture | v0.4.0 | v0.5.0 candidate | Change |
| --- | ---: | ---: | ---: |
| Plain REST model | 4.493 | 5.033 | +12.0% |
| Plain Gateway | 6.956 | 7.620 | +9.5% |
| Rich REST model | 5.866 | 15.900 | +171.1% |
| Rich Gateway | 8.475 | 18.611 | +119.6% |

The plain input included zero flags and empty arrays. The rich input included an embed and attachment that v0.4.0 skipped. With a large embed and an attachment, the median increase in resident memory while filling the Gateway buffer rose from 2.13 to 4.13 MiB. The buffer holds at most 256 events, not a fixed number of bytes. These are fixture measurements, not production predictions.

## v0.4.0 release evidence

The [pinned qualification and release record](https://github.com/SilicordHQ/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Docs/ReleaseVerification.md#v040-qualification-mission-028) reports warnings-as-errors builds, offline correctness and sanitizer runs, and an independent consumer. Qualification ran on arm64 macOS 26.7.5, Xcode 27.3, and Swift 6.4.4. The macOS 26.6 deployment floor was checked at build time, not on a 26.6 runtime.

The [dedicated-guild probe](https://github.com/SilicordHQ/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Docs/ReleaseVerification.md#dedicated-live-verification) exercised selected guild, channel, role, member, public thread, and forum operations. It matched 24 identity-scoped dispatches in one uninterrupted session and confirmed removal of the resources it created. This is not coverage of every typed endpoint or event. Private archives, other-user thread membership changes, guild updates and removal, forced reconnects, induced rate limits, and interaction execution were not exercised live in that mission.

[Fixture measurements](https://github.com/SilicordHQ/silicord/blob/51109908a048833a21a028fd79ecbb7cf58205e4/Docs/ReleaseVerification.md#comparative-performance) show higher decoding and buffering costs for typed resource events than for the old unknown-event path, especially with large snapshots and mixed resource and interaction traffic. They are not production throughput or latency guarantees.

## Historical v0.3.0 evidence

These results come from the [tagged v0.3.0 verification record](https://github.com/SilicordHQ/silicord/blob/v0.3.0/Docs/ReleaseVerification.md#v030-verification). The website does not rerun framework benchmarks or live tests. The measurements describe the tested fixture workloads, not Discord network throughput or production latency.

## Test environment and method

The release record identifies an Apple M4 MacBook Air (16 GiB), macOS 26.7.5, Xcode 27.3, and Swift 6.4.4. macOS 26.6 was verified as the deployment target, not as a running OS.

The common workloads compared v0.2.0 and the v0.3.0 candidate on the same machine and toolchain. Prebuilt release test processes ran sequentially in control, candidate, candidate, control order, with five measurements after warm-up per process. The new interaction workloads used five release measurements after warm-up and synthetic HTTP and Gateway transports. No benchmark contacted Discord.

## Fixture throughput and latency

Rates below are in **thousands of operations per second**. The latency column preserves the recorded p50 and p95 in microseconds. Decode and prepared routing latencies are batch means; burst latencies measure injection to handler entry, not the completion of the handler or a live reply.

| Interaction workload | Rate (observed range) | p50 / p95 (µs) |
| --- | ---: | ---: |
| Decode four typed envelope shapes | 55.35 (54.94 to 55.87) | 18.129 / 18.473 |
| Prepared route lookup and argument validation | 2,536.38 (2,482.97 to 2,579.41) | 0.397 / 0.418 |
| Interaction-only burst to handler entry | 30.06 (29.44 to 30.35) | 267.042 / 498.167 |
| Mixed burst to handler entry | 16.39 (16.22 to 16.61) | 506.125 / 930.875 |

Prepared routing starts with decoded inputs and bound IDs, and does not run handlers. The burst test injects 12 slash commands and four autocomplete requests. The mixed workload adds 16 message creates and 16 unknown dispatches to each burst, but its reported rate counts only interactions. Retained response state may fill before workers saturate under sustained traffic; the bursts do not model holding every response until token expiry.

In the [paired comparison](https://github.com/SilicordHQ/silicord/blob/v0.3.0/Docs/ReleaseVerification.md#contemporaneous-v020-comparison), rates for the common Snowflake, REST, and Gateway workloads changed by no more than 1.2% in the combined samples. Some changes varied in direction across process pairs. The ranges are observed extremes, not confidence intervals or equivalence bounds. Scheduling, temperature, and build layout can affect the readings; they do not establish a speedup or regression attributable to one change.

## Resource and stress observations

- In one 30-second paired Gateway soak, the candidate delivered 5,991,552 fixture dispatches with no drops and all six heartbeat responses. Peak whole-process RSS was 39.42 MiB, versus 38.27 MiB for the control. Separate resource workloads intentionally filled buffers and produced expected drops.
- In three quiescent interaction windows of 10.01 to 10.66 seconds, whole-process CPU time was 0.45 to 0.86 ms and RSS was 38.28 to 38.66 MiB. No fixture heartbeat or callback was due. This is not a steady-state production memory or energy measurement.
- Debug, release, AddressSanitizer, and ThreadSanitizer runs each executed 202 correctness tests. Six separate sanitizer resource runs reported no findings, including interaction stress runs that saturated the default queues. Short runs and sampled RSS do not establish leak freedom or absence of races.

## Live integration coverage

The release record reports dedicated-guild checks for guild command management, slash commands including grouped arguments, both context menus, autocomplete, immediate and deferred replies, and original and follow-up message operations. The first nested invocation check did not pass; the harness was corrected and the rerun verified it. The probe reconciled temporary resources. Guild permission listing worked, but the test command had no command-specific override and no permission writes were attempted.

Global deployment, induced network failure or rate limiting, and a macOS 26.6 runtime were not checked live. See the [live evidence and limitations](https://github.com/SilicordHQ/silicord/blob/v0.3.0/Docs/ReleaseVerification.md#live-command-and-interaction-verification) and [supported configurations](/reference/v0.5.0/markdown/guides/releases.md#support-limits).

## Website examples

The v0.5.0 [installation manifest](/reference/v0.5.0/markdown/guides/installation.md) and Swift examples compiled together in a fresh SwiftPM consumer pinned to the published tag, in debug and release with warnings as errors. Compilation did not run the examples against Discord.

The original v0.3.0 Swift examples were compiled in an independent SwiftPM consumer using Swift 6.4.4 on arm64 macOS 26.7.5. The consumer resolved the published v0.3.0 tag to `ac74bcd4f06e9d5569d4e934052e25fabe6ef2d3` and targeted macOS 26.6. Both tagged bot executables also built during WEB-003. These checks did not run the examples against Discord or test a macOS 26.6 runtime.
