# Original firmware — not supplied

The PDF describes a hardware prototype and firmware behavior, but does not contain the actual source code. This folder is reserved for the team's original, verified firmware.

The browser demo is **not** executable on an ESP8266 or R3 board and should not be flashed to any hardware.

## What to add here later

- Actual Arduino IDE sketch(es) or MicroPython source, as applicable
- Confirmed board model and pin map for every sensor
- Verified dependency and board-package versions
- Sensor sampling, validation, filtering and averaging settings
- Cloud platform choice and configuration template without secrets
- Bench test procedure and evidence
- Applicable electrical safety and privacy review

A logical pseudocode summary is available in [FIRMWARE_FLOW.md](FIRMWARE_FLOW.md). No GPIO configuration, medical thresholds, or clinical decision logic are assumed.
