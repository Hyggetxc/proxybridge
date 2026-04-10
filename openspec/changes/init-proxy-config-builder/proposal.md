## Why

Users who buy SOCKS5/S5 proxy service often receive inconsistent connection formats and do not know how to convert them into a Clash Verge Rev configuration safely. `ProxyBridge` is needed now as a standalone local-first tool so users can import raw provider input, verify parsed fields visually, choose AI-oriented routing behavior, and export a usable local `.yaml` file with onboarding guidance.

## What Changes

- Create a standalone product focused on converting SOCKS5 proxy input into Clash Verge Rev local YAML.
- Add dual-pane import flow with raw input on the left and editable normalized parse results on the right.
- Support three input styles: encoded URI, plaintext URI, and structured host/port/username/password text.
- Add OS-aware routing profile selection for `macOS` and `Windows`.
- Add three routing modes: global proxy, AI/programming recommended profile, and custom selection.
- Add hidden system-required validation routing for `www.ipipseek.com` so users can verify their exit IP after import.
- Generate downloadable local YAML for Clash Verge Rev and provide mode-aware import and troubleshooting guidance.
- Ship V1 in Chinese only while keeping the frontend structure ready for future internationalization.

## Capabilities

### New Capabilities
- `proxy-input-normalization`: Parse supported SOCKS5 input formats into a normalized editable proxy model with validation and correction states.
- `routing-profile-selection`: Let users select OS, routing mode, and AI-related destinations while enforcing system-required validation targets.
- `clash-verge-yaml-export`: Generate a local Clash Verge Rev YAML file plus import, validation, and troubleshooting guidance aligned with the generated mode.

### Modified Capabilities

None.

## Impact

- New standalone product workspace under `proxy-config-builder/`
- New OpenSpec change with three new capability specs
- Future implementation will affect frontend parsing, validation, rules generation, YAML download flow, and tutorial content
