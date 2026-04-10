## Context

This change bootstraps `ProxyBridge`, a standalone product that converts provider-supplied SOCKS5 proxy input into a local Clash Verge Rev YAML file. The product is intentionally scoped to a local-first browser experience with no backend storage, no subscription hosting, and no one-click import into third-party clients. The primary user problem is not only format conversion, but also parse trust: users need to see what the tool understood, correct mistakes before export, choose AI-oriented routing behavior, and follow a clear import and validation loop after download.

The product must support three input families already confirmed in discovery:

- encoded `socks://` links
- plaintext `socks://` or `socks5://` links
- structured host/port/username/password text

The product must also distinguish between cross-platform web/API routing and OS-specific desktop application routing. `macOS` and `Windows` are in scope for V1; `Linux` is out of scope.

## Goals / Non-Goals

**Goals:**
- Build the product around a dual-pane import and correction flow so users can compare raw input and normalized output directly.
- Normalize all supported inputs into a single SOCKS5 export model.
- Generate OS-aware routing selections for AI and programming scenarios.
- Export a local Clash Verge Rev YAML file with a stable rule layering model.
- Provide a complete post-export loop: import guidance, enablement guidance, IP verification, and troubleshooting.
- Ship a Chinese-first UI in V1 while keeping copy access behind a lightweight message dictionary so bilingual support can land later without restructuring.

**Non-Goals:**
- Support provider subscriptions, remote config hosting, or URL-scheme one-click import.
- Support multiple third-party clients in V1.
- Support multi-node balancing,测速, health checks, or subscription refresh.
- Support Linux in V1.
- Ship bilingual copy or a language switcher in V1.
- Expose raw Clash/Mihomo rule syntax directly in the main user flow.

## Decisions

### 1. Use a dual-pane import model instead of a single parsed form

The left pane holds raw provider input. The right pane shows normalized fields for `name`, `type`, `server`, `port`, `username`, `password`, and `udp`.

Why:
- The product is a converter, so users need visibility into how the tool interpreted provider content.
- Parse confidence can vary by input format and provider quirks.
- Allowing correction before export reduces support burden and improves trust.

Alternative considered:
- A single smart form that hides raw parsing details. Rejected because it makes failures feel opaque and gives users no reliable correction surface.

### 2. Normalize into a single export model before generating YAML

The UI and parser do not generate YAML directly. They produce a normalized proxy object plus an export profile object.

Proposed internal model:

```text
normalizedProxy
  name
  type
  server
  port
  username
  password
  udp

exportProfile
  targetClient
  os
  mode
  selectedDesktopApps
  selectedWebTargets
  selectedDevTargets
  systemForcedTargets
  proxy
```

Why:
- Keeps parsing, validation, routing selection, and export logic decoupled.
- Makes later support for additional clients possible without redesigning the import flow.

Alternative considered:
- Bind UI fields directly to YAML sections. Rejected because it couples UX too tightly to one config format and makes validation brittle.

### 3. Scope V1 export to one local Clash Verge Rev YAML artifact

V1 exports one local `.yaml` file for Clash Verge Rev. It does not emit Merge configs or subscription URLs.

Why:
- Matches the agreed route-A delivery model.
- Reduces ambiguity around client behaviors and import steps.
- Keeps onboarding guidance simple.

Alternative considered:
- Export Merge config in V1. Rejected because it adds conceptual overhead and requires more client-specific explanation.

### 4. Separate routing into user-visible groups and hidden system rules

User-visible routing targets are grouped into:
- desktop applications
- AI websites and APIs
- developer tools

System-required targets are maintained separately and not shown as checkboxes. `www.ipipseek.com` is always included in proxy routing.

Why:
- Validation routing is operational plumbing, not a user-facing choice.
- Keeping it hidden avoids unnecessary confusion while preserving a reliable verification path.

Alternative considered:
- Expose every destination as a checkbox. Rejected because it increases cognitive load and makes users more likely to break the validation flow.

### 5. Support `macOS` and `Windows` explicitly in V1

The export flow requires OS selection before desktop-application routing is generated.

Why:
- Desktop process rules are OS-dependent.
- Web and API rules are mostly cross-platform, but desktop mappings are not.
- Explicit OS selection is clearer than silent auto-detection in a browser tool.

Alternative considered:
- Auto-detect OS from the browser. Rejected because users may generate configs for another machine, and detection can be misleading.

### 6. Default `udp` to false and educate instead of auto-enabling

The normalized proxy model defaults UDP to off. The UI explains that most AI web, API, and desktop tool scenarios do not require UDP, and advises enabling it only when the provider explicitly supports it or the user has a known UDP use case.

Why:
- Safer default for the target audience.
- Reduces false assumptions about provider capability.

Alternative considered:
- Default UDP to true. Rejected because it over-assumes provider support and is unnecessary for the main product scenarios.

### 7. Use a fixed rule layering strategy in generated YAML

Generated rules are ordered as:
1. local/direct safety rules
2. system-required validation routing
3. user-selected website and API routing
4. OS-aware desktop application routing
5. final mode-dependent fallback

Mode-dependent fallback:
- `global proxy` -> unmatched traffic falls back to proxy
- `recommended` and `custom` -> unmatched traffic falls back to direct

Why:
- Rule order is behavior, so it must be deterministic.
- The three user modes map cleanly to two fallback behaviors.

Alternative considered:
- Use one shared fallback for all modes. Rejected because it would make recommended and custom behave too broadly.

### 8. Keep V1 UI Chinese-only but route strings through a message map

The first implementation ships in Chinese only, but UI copy is still organized behind a small message dictionary and rendering helpers instead of hardcoding strings inline across handlers.

Why:
- Avoids paying the product complexity cost of bilingual UX in V1.
- Preserves a clean future path for English and other locales.

Alternative considered:
- Hardcode all strings in templates and refactor later. Rejected because it creates avoidable churn once i18n is introduced.

### 9. Use a Replicate-inspired visual direction for V1

The UI should follow a clean white canvas, code-forward aesthetic closer to Replicate than to purple-heavy product styles such as Linear.

Why:
- ProxyBridge is a utility product with parsing, YAML preview, and technical trust requirements.
- A crisp white layout with technical contrast improves readability for forms, code blocks, and tutorials.
- This direction avoids over-stylizing the page while still feeling intentional and product-grade.

Alternative considered:
- Linear-inspired minimal purple UI. Rejected because the purple accent is less aligned with this product's trust-and-tooling tone and would make the YAML workbench feel more like a generic SaaS shell.

## Risks / Trade-offs

- [Provider formats vary beyond the three confirmed input styles] → Keep parser tolerant, preserve correction flow, and treat the editable normalized pane as the safety valve.
- [Desktop routing rules may vary by installation form or OS nuance] → Use product labels in UI, maintain OS-specific mappings internally, and document that desktop routing compatibility can vary by environment.
- [Users may assume successful import means the proxy service itself is healthy] → Keep troubleshooting explicit that the tool converts configuration but does not guarantee provider availability.
- [Minimal YAML may not satisfy advanced user expectations] → Keep V1 intentionally narrow and defer Merge configs, multi-client export, and advanced networking knobs to later changes.

## Migration Plan

- No production migration is required because this is a new standalone product.
- Rollback for V1 is limited to removing or revising generated exports and guidance content during development.

## Open Questions

- Should the first implementation ship with a curated visual logo/name now, or stay generic until the UI is stable?
- Do we want a downloadable example YAML and sample inputs in V1, or keep examples inline only?
