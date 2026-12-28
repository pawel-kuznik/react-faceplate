## [Unreleased]

### Added

- Cursor changes when over a button.
- It's possible to specify widths on the FormFieldLine.
- ButtonLine component supports `align` property.
- Added DescriptiveHeader component.

### Fixed

- FormFieldLine behaves like a FormField (it takes label and option description in addition to inputs)
- FormField no longer remounts its input on every re-render, so the input keeps its focus and value.
