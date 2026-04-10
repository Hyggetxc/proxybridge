## ADDED Requirements

### Requirement: Tool MUST require operating system selection for desktop routing
The system MUST require the user to choose `macOS` or `Windows` before generating desktop-application routing rules.

#### Scenario: User chooses macOS
- **WHEN** the user selects `macOS`
- **THEN** the system uses macOS-specific desktop application rule mappings for generated routing

#### Scenario: User chooses Windows
- **WHEN** the user selects `Windows`
- **THEN** the system uses Windows-specific desktop application rule mappings for generated routing

### Requirement: Tool MUST provide three routing modes
The system MUST support `global proxy`, `AI/programming recommended`, and `custom selection` routing modes.

#### Scenario: User selects global proxy
- **WHEN** the user selects `global proxy`
- **THEN** the exported profile routes all unmatched traffic through the proxy

#### Scenario: User selects recommended profile
- **WHEN** the user selects `AI/programming recommended`
- **THEN** the system preselects the default AI-oriented destinations defined by the product

#### Scenario: User selects custom profile
- **WHEN** the user selects `custom selection`
- **THEN** the system exposes editable destination groups for the user to control

### Requirement: Tool MUST expose grouped selectable destinations
The system MUST present user-selectable destinations in grouped sections for desktop applications, AI websites and APIs, and developer tools.

#### Scenario: User views destination groups
- **WHEN** the routing profile section is displayed
- **THEN** the system groups user-selectable routing targets by destination type instead of exposing raw process or rule syntax

#### Scenario: User updates selections
- **WHEN** the user checks or unchecks selectable targets in custom mode
- **THEN** the system updates the exported routing profile using those selections

### Requirement: Recommended profile MUST include default AI-oriented targets
The recommended profile MUST preselect Codex, Cursor, VS Code, Claude Desktop, ChatGPT Desktop, ChatGPT, OpenAI API, Claude, Anthropic API, Gemini, and Perplexity.

#### Scenario: Recommended mode is activated
- **WHEN** the user switches into recommended mode
- **THEN** the system marks the default AI-oriented targets as selected

### Requirement: Tool MUST include hidden system-required validation routing
The system MUST always include `www.ipipseek.com` as a proxy-routed destination for validation and MUST NOT expose this target as a user-editable selection.

#### Scenario: User reviews selectable targets
- **WHEN** destination checkboxes are rendered
- **THEN** `www.ipipseek.com` does not appear as a user-selectable item

#### Scenario: Export is generated
- **WHEN** any routing mode is exported
- **THEN** the generated routing profile includes proxy routing for `www.ipipseek.com`

### Requirement: Non-global modes MUST default unmatched traffic to direct access
The system MUST send unmatched traffic to direct access for recommended and custom modes.

#### Scenario: Recommended profile handles unmatched traffic
- **WHEN** a destination does not match a selected AI-oriented rule and the mode is recommended
- **THEN** the exported profile sends that unmatched traffic to direct access

#### Scenario: Custom profile handles unmatched traffic
- **WHEN** a destination does not match a selected custom rule and the mode is custom
- **THEN** the exported profile sends that unmatched traffic to direct access
