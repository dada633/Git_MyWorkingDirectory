<!--
Sync Impact Report
- Version change: unversioned -> 1.0.0
- Modified principles: none (initial governed constitution)
- Added sections: Core Principles; Security and Quality Constraints; Development Workflow
- Removed sections: none
- Follow-up TODOs: confirm RATIFICATION_DATE
-->

# my-project Constitution

## Core Principles

### I. Specification Before Implementation

Every user-facing change MUST begin with a clear specification that defines scope, behavior,
acceptance criteria, and constraints. Implementation decisions MUST trace back to those
requirements, and unresolved assumptions MUST be documented or clarified before work proceeds.

### II. Test-Driven Quality

Tests MUST be written for behavior that the change introduces or fixes. The smallest relevant test
suite MUST be run before completion, and failures MUST be addressed rather than hidden. Existing
behavior MUST remain intact unless the specification explicitly changes it.

### III. Small, Reviewable Changes

Changes MUST be scoped to the requested outcome and must avoid unrelated refactoring or cleanup.
Source, configuration, documentation, and tests MUST remain internally consistent and reviewable
as a single coherent change.

### IV. Security and Data Protection

Credentials and sensitive data MUST NOT be committed, logged, or exposed through public interfaces.
Inputs MUST be validated at trust boundaries, and permission or authorization assumptions MUST be
made explicit. Security-sensitive failures MUST be reported clearly and handled conservatively.

### V. Simplicity and Maintainability

Solutions MUST prefer the simplest design that satisfies the requirements and documented
constraints. Dependencies, abstractions, and complexity MUST be justified by a concrete need.
User-facing behavior and public interfaces MUST remain understandable and well documented.

## Security and Quality Constraints

The project MUST use the repository's existing tools and conventions for building, linting,
formatting, and testing. New dependencies MUST be necessary, maintained, and compatible with the
project's requirements. Secrets MUST remain outside source control and configuration committed to
the repository MUST not contain environment-specific credentials.

Automated verification MUST cover the measurable acceptance criteria defined in the specification.
Code and documentation changes MUST pass the smallest applicable validation suite before merge.

## Development Workflow

Work MUST follow the Spec Kit lifecycle: specification, clarification when needed, implementation
planning, task breakdown, implementation, and verification. Pull requests or equivalent reviews
MUST confirm that the diff addresses the specification, preserves existing behavior, includes
appropriate tests, and records any intentional exceptions.

Complexity MUST be justified in the implementation plan, and reviewers MUST reject changes that
introduce avoidable design, dependency, or operational risk.

## Governance

This constitution supersedes ad hoc project practices. Amendments require a documented proposal,
review, and migration plan for changes that affect existing development work. Every amendment
MUST update this file, the semantic version, and the amendment date consistently.

Versioning follows semantic versioning:

- MAJOR: backward-incompatible governance or principle removals or redefinitions.
- MINOR: new principles or sections, or materially expanded guidance.
- PATCH: clarifications, wording improvements, or non-semantic refinements.

All specifications, plans, and reviews MUST verify compliance with this constitution. A
constitution exception MUST identify the affected principle, rationale, scope, and approval
requirements.

**Version**: 1.0.0 | **Ratified**: TODO(RATIFICATION_DATE): confirm original adoption date | **Last Amended**: 2026-12-11
