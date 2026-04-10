## ADDED Requirements

### Requirement: Tool MUST export a local Clash Verge Rev YAML file
The system MUST generate a downloadable local `.yaml` configuration file compatible with Clash Verge Rev.

#### Scenario: User downloads generated configuration
- **WHEN** the normalized proxy data and routing selections are valid
- **THEN** the system generates and downloads a local `.yaml` file for Clash Verge Rev

### Requirement: Exported YAML MUST use a stable layered structure
The exported YAML MUST include a minimal runtime layer, one SOCKS5 proxy definition, proxy groups, system-required routing rules, user-selected routing rules, and a mode-appropriate fallback rule.

#### Scenario: YAML is generated for recommended mode
- **WHEN** the user exports a recommended AI/programming profile
- **THEN** the YAML contains a SOCKS5 proxy entry, proxy groups, validation routing for `www.ipipseek.com`, selected AI-oriented rules, and a final direct fallback for unmatched traffic

#### Scenario: YAML is generated for global mode
- **WHEN** the user exports a global proxy profile
- **THEN** the YAML contains a SOCKS5 proxy entry, proxy groups, and a final proxy fallback for unmatched traffic

### Requirement: Tool MUST expose YAML preview before download
The system MUST show a YAML preview so the user can inspect the generated configuration before copying or downloading it.

#### Scenario: User reaches export step
- **WHEN** a valid export model has been generated
- **THEN** the system displays a readable YAML preview before the user copies or downloads it

### Requirement: Tool MUST provide mode-aware import guidance
The system MUST provide import instructions that match the generated profile mode and target client.

#### Scenario: User exported global mode
- **WHEN** the system shows post-export guidance for a global profile
- **THEN** the guidance explains that all traffic will route through the proxy after import

#### Scenario: User exported rule-based mode
- **WHEN** the system shows post-export guidance for a recommended or custom profile
- **THEN** the guidance explains that the client should run in rule mode after import

### Requirement: Tool MUST provide validation and troubleshooting guidance
The system MUST provide post-export guidance for importing the YAML, enabling the profile, validating the exit IP through `www.ipipseek.com`, and troubleshooting common failures.

#### Scenario: User validates routed IP
- **WHEN** the user opens the validation step after export
- **THEN** the guidance instructs the user to visit `www.ipipseek.com` and compare the observed IP against the imported proxy IP

#### Scenario: User troubleshoots browser routing
- **WHEN** the user reports that browser traffic did not route as expected
- **THEN** the guidance tells the user to verify that the generated profile is active, the correct mode is selected, and system proxy or TUN settings are enabled as needed
