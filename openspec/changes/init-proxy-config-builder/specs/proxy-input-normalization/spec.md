## ADDED Requirements

### Requirement: Tool MUST accept supported SOCKS5 input forms
The system MUST accept SOCKS5 proxy configuration input in encoded URI form, plaintext URI form, and structured text form, then attempt to normalize the input into a single SOCKS5 proxy object.

#### Scenario: Encoded URI is imported
- **WHEN** the user provides an encoded `socks://` style URI with optional remarks metadata
- **THEN** the system parses the payload and maps it into normalized proxy fields

#### Scenario: Plaintext URI is imported
- **WHEN** the user provides a plaintext `socks://` or `socks5://` URI with host, port, and optional credentials or display name
- **THEN** the system parses the URI into normalized proxy fields without requiring manual pre-processing

#### Scenario: Structured text is imported
- **WHEN** the user provides host, port, username, and password as plain text lines
- **THEN** the system extracts recognized values and maps them into normalized proxy fields

### Requirement: Tool MUST use dual-pane import and correction flow
The system MUST present raw input and normalized parse results in a dual-pane layout so the user can compare source content and parsed output before continuing.

#### Scenario: User reviews parse output next to source input
- **WHEN** the system completes an initial parse attempt
- **THEN** the UI shows raw input in the left pane and normalized editable fields in the right pane at the same time

#### Scenario: User corrects parsed values
- **WHEN** the parse result contains incorrect or incomplete values
- **THEN** the user can edit normalized fields directly before configuration export

### Requirement: Tool MUST expose normalized proxy fields
The system MUST normalize imported data into fields for `name`, `type`, `server`, `port`, `username`, `password`, and `udp`.

#### Scenario: Default protocol is assigned
- **WHEN** a supported input format is parsed successfully
- **THEN** the system sets `type` to `socks5`

#### Scenario: Default UDP value is assigned
- **WHEN** a supported input format is parsed successfully
- **THEN** the system sets `udp` to `false` unless the user changes it

### Requirement: Tool MUST validate required fields before export
The system MUST require `server` and `port` before allowing export, and MUST require `username` and `password` together whenever either credential field is present.

#### Scenario: Required fields are complete
- **WHEN** `server` and `port` are valid and credential pairing is valid
- **THEN** the system allows the user to continue toward export

#### Scenario: Credentials are incomplete
- **WHEN** only `username` or only `password` is present
- **THEN** the system blocks export and tells the user that both credential fields must be provided together

#### Scenario: Port is invalid
- **WHEN** the parsed or edited port is outside `1-65535` or is not numeric
- **THEN** the system blocks export and highlights the port field as invalid

### Requirement: Tool MUST communicate parse confidence states
The system MUST communicate whether parsing succeeded fully, partially, or failed, so the user knows whether correction is required.

#### Scenario: Parsing succeeds fully
- **WHEN** all required fields are recognized and valid
- **THEN** the system shows a success state indicating the configuration can proceed

#### Scenario: Parsing succeeds partially
- **WHEN** the system can determine some but not all required or credential fields
- **THEN** the system shows a partial-parse state and asks the user to complete missing fields

#### Scenario: Parsing fails
- **WHEN** the system cannot determine at least the target server and port
- **THEN** the system shows a parse failure state and keeps the user in correction flow

### Requirement: Tool MUST explain UDP usage before enabling it
The system MUST default UDP to off and MUST explain that users should enable it only when their provider explicitly supports UDP or they have a known UDP-dependent use case.

#### Scenario: User views UDP control
- **WHEN** the normalized proxy fields are displayed
- **THEN** the UDP control shows an explanation that common AI web, API, and desktop tool scenarios usually do not require UDP

#### Scenario: User enables UDP
- **WHEN** the user turns UDP on
- **THEN** the system reminds the user to confirm provider support for UDP before export
