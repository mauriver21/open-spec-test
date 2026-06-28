## ADDED Requirements

### Requirement: Mandatory UI Localization
All user-facing text strings SHALL be defined in translation catalogs and accessed reactively via the translation engine. Raw or hardcoded string literals in presentation layer components are forbidden.

#### Scenario: Verify use of t function
- **WHEN** UI components rendering text are parsed or reviewed
- **THEN** they must resolve all text dynamically using the `t` function from `useTranslation` rather than raw string literals.
