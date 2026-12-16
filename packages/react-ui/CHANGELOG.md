# React UI changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

_NOTE: This is an automatically generated file. Do not modify contents of this file manually._

## [0.20.2] - 2026-12-16
### Fixed
- [SplitButton] Label the menu control and restore focus on Escape
- [PageDrawer] Label the drawer toggle for screen readers
- [SearchHeader] Label the search input and icon buttons for screen readers

## [0.20.1] - 2026-12-16
### Fixed
- Missing repository link on npm

## [0.20.0] - 2026-12-16
### Changed
- [DatePicker] BREAKING - Use PickersTextField props for renderInput and onBlur
- BREAKING - Require Material UI and MUI X v9

### Fixed
- Release pipeline
- [PageDrawer] Honor root z-index overrides in sx callbacks and arrays

## [0.19.0] - 2026-10-16
### Added
- [ConfirmDialog] Custom body content via children

### Changed
- [ConfirmButton] BREAKING - Move dialog props to slotProps.dialog and use slots.dialog for components

### Fixed
- [ConfirmButton] Allow omitting onConfirm as intended

## [0.18.0] - 2026-06-12
### Changed
- Updated packages
- Switched linting from ESLint to Biome

## [0.17.0] - 2025-06-05
### Added
- [SideNav] Component

## [0.16.0] - 2025-04-02
### Added
- [PageDrawer] `bgColor` and `slots` optional props

### Changed
- Updated MUI to v7

## [0.15.0] - 2025-04-01
### Changed
- Updated MUI to v6

## [0.14.1] - 2024-02-05
### Fixed
- [DropdownButton] Properly disabling the button if the disable prop is passed in

## [0.14.0] - 2024-01-26
### Changed
- [Select] The way list decorators are injected

## [0.13.0] - 2024-01-19
### Added
- [ConfirmButton] `iconButton` optional prop

### Fixed
- [DropdownButton] `onClick` prop type

## [0.12.0] - 2024-01-08
### Added
- [ItemAccordion] ItemAccordion component

## [0.11.0] - 2024-01-04
### Changed
- [SearchHeader] Made `children` prop required

### Fixed
- [DateTimeRangePicker] Error caused by changing date through the input

## [0.10.1] - 2023-12-15
### Fixed
- Updated dependencies

## [0.10.0] - 2023-12-15
### Added
- SearchHeader component

## [0.9.0] - 2023-11-27
### Changed
- SplitButton now using custom button loading implementation

### Removed
- mui-lab dependency

## [0.8.0] - 2023-11-27
### Added
- Select listEndDecorator prop
- Select listStartDecorator prop

### Fixed
- Loosen peer-dependencies
- Added date-fns peer-dep
- ConfirmDialog header heading level

## [0.7.0] - 2023-11-27
### Added
- Select listEndDecorator prop
- Select listStartDecorator prop

### Fixed
- Loosen peer-dependencies
- Added date-fns peer-dep
- ConfirmDialog header heading level

## [0.6.0] - 2023-11-07
### Added
- Ability to resize PageDrawer

### Fixed
- Updated dependencies

## [0.5.0] - 2023-10-17
### Changed
- Simplified PageDrawer component to use sitcky instead of absolute positioning

## [0.4.1] - 2023-10-15
### Fixed
- Updated dependencies

## [0.4.0] - 2023-09-29
### Added
- ConfirmButton component
- DatePicker component
- Select component
- SplitButton component

## [0.3.0] - 2023-09-15
### Added
- TimeInput component
- ConfirmDialog component
- DateTimeRangePicker component

## [0.2.1] - 2023-09-11
### Fixed
- Publishing secrets not available

## [0.2.0] - 2023-09-11
### Added
- DropdownButton component
- PageDrawer component

## [0.1.0] - 2023-09-11
### Added
- Initial version
