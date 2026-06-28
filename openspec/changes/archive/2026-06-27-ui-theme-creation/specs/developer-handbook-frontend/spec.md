## ADDED Requirements

### Requirement: Active Theme & Mode Selection
The application SHALL support selecting the active theme (default, ocean, sunset) and mode (light, dark) from the Home Page. The selection SHALL instantly update the theme context and persist in the global Redux state.

#### Scenario: Change active theme and toggle mode
- **WHEN** the user selects a new theme option or toggles the light/dark mode switch
- **THEN** the state must be updated in Redux, and the ThemeProvider must apply the selected styling instantly.
