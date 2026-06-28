## ADDED Requirements

### Requirement: Storybook Theme Integration
Storybook SHALL support choosing active themes and modes dynamically from the Storybook toolbar and reflect these changes on all rendered component stories.

#### Scenario: Change theme in Storybook toolbar
- **WHEN** the developer selects a theme or mode in the Storybook toolbar
- **THEN** all stories wrapped in the theme context must update their styles instantly.

### Requirement: General Type Separation (Interfaces)
All general data model types and interfaces SHALL reside inside the `src/interfaces/` directory as single-type/single-interface files. Component-specific props and types SHALL remain encapsulated in their respective component files.

#### Scenario: Verify interface location
- **WHEN** general types or component-specific types are inspected
- **THEN** general types must reside in `src/interfaces/` (one file per type), while component-specific types must reside in the component files.
