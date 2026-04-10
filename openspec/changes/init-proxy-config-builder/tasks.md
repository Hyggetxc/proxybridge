## 1. Product Skeleton

- [x] 1.1 Initialize standalone frontend project structure inside `proxy-config-builder`
- [x] 1.2 Add the base page shell, navigation, hero section, and section anchors for import, routing, export, and tutorial flows
- [x] 1.3 Add product copy placeholders for trust messaging, validation messaging, and client-specific headings

## 2. Input Parsing And Correction Flow

- [x] 2.1 Implement raw input parsing for encoded URI, plaintext URI, and structured text formats
- [x] 2.2 Build the dual-pane import layout with raw input on the left and normalized editable fields on the right
- [x] 2.3 Implement validation, parse success states, partial parse states, parse failure states, and UDP guidance messaging

## 3. Routing Profile Selection

- [x] 3.1 Implement required OS selection for `macOS` and `Windows`
- [x] 3.2 Implement routing mode selection for global, recommended, and custom behaviors
- [x] 3.3 Implement grouped destination selection for desktop applications, AI websites/APIs, and developer tools
- [x] 3.4 Add system-required validation routing for `www.ipipseek.com` without exposing it as a user-editable option

## 4. YAML Generation And Export

- [x] 4.1 Implement normalized export model assembly from proxy fields, OS, mode, and routing selections
- [x] 4.2 Implement Clash Verge Rev YAML generation with stable rule layering and mode-dependent fallback behavior
- [x] 4.3 Add YAML preview, copy action, and local `.yaml` download behavior

## 5. Guidance And Verification Loop

- [x] 5.1 Implement post-export import guidance for Clash Verge Rev
- [x] 5.2 Implement mode-aware enablement guidance for global and rule-based exports
- [x] 5.3 Implement validation guidance that sends users to `www.ipipseek.com` to confirm the exit IP
- [x] 5.4 Implement troubleshooting content for failed import, invalid credentials, inactive routing, and browser traffic not using the proxy

## 6. Verification

- [x] 6.1 Test supported input samples across all three input styles
- [x] 6.2 Test recommended and custom routing outputs on both `macOS` and `Windows` profiles
- [ ] 6.3 Verify generated YAML renders correctly in preview and downloads as a valid local file
- [x] 6.4 Run OpenSpec validation and fix any artifact issues
