# CLAUDE.md - AI Assistant Guide

This file provides comprehensive guidance for AI assistants (like Claude) working on this codebase. It explains the project structure, development workflows, conventions, and best practices to follow.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Repository Structure](#repository-structure)
3. [Development Workflow](#development-workflow)
4. [Coding Conventions](#coding-conventions)
5. [Git Practices](#git-practices)
6. [Testing Guidelines](#testing-guidelines)
7. [Documentation Standards](#documentation-standards)
8. [AI Assistant Specific Guidelines](#ai-assistant-specific-guidelines)
9. [Common Tasks](#common-tasks)
10. [Troubleshooting](#troubleshooting)

---

## Project Overview

### Purpose
*[To be filled: Brief description of what this project does and its main objectives]*

### Tech Stack
*[To be filled: Languages, frameworks, and key dependencies]*
- **Language**: [e.g., TypeScript, Python, Go, etc.]
- **Framework**: [e.g., React, Next.js, FastAPI, etc.]
- **Build Tools**: [e.g., Webpack, Vite, etc.]
- **Testing**: [e.g., Jest, Pytest, etc.]
- **Package Manager**: [e.g., npm, yarn, pnpm, pip, etc.]

### Key Dependencies
*[To be filled: Important libraries and their purposes]*

---

## Repository Structure

```
/
├── .git/                 # Git configuration and history
├── src/                  # Source code (to be created)
├── tests/                # Test files (to be created)
├── docs/                 # Documentation (to be created)
├── config/               # Configuration files (to be created)
├── scripts/              # Build and utility scripts (to be created)
├── .gitignore           # Git ignore patterns (to be created)
├── README.md            # Project documentation (to be created)
├── package.json         # Project dependencies (if Node.js)
└── CLAUDE.md            # This file - AI assistant guide
```

### Directory Purposes

- **src/**: Main source code
  - *[To be filled: Subdirectory structure and purposes]*

- **tests/**: All test files
  - *[To be filled: Test organization strategy]*

- **docs/**: Additional documentation
  - *[To be filled: Documentation types and organization]*

- **config/**: Configuration files for different environments
  - *[To be filled: Configuration strategy]*

---

## Development Workflow

### Setting Up Development Environment

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd claude
   ```

2. **Install dependencies**
   ```bash
   # [To be filled based on project type]
   # npm install
   # pip install -r requirements.txt
   # go mod download
   ```

3. **Set up environment variables**
   ```bash
   # [To be filled: Environment setup instructions]
   ```

4. **Run development server**
   ```bash
   # [To be filled: Development server command]
   ```

### Branch Strategy

- **Main Branch**: `main` or `master` (production-ready code)
- **Feature Branches**: `claude/claude-md-<session-id>` format for Claude AI work
- **Other Conventions**: *[To be filled: Additional branch naming conventions]*

### Pull Request Process

1. Create a feature branch from main
2. Make changes with clear, atomic commits
3. Write/update tests for new functionality
4. Update documentation as needed
5. Push to remote branch
6. Create pull request with descriptive title and summary
7. Address review feedback
8. Merge when approved

---

## Coding Conventions

### General Principles

1. **Simplicity First**: Write simple, readable code; avoid over-engineering
2. **No Premature Abstraction**: Don't create abstractions until needed
3. **Delete Unused Code**: Remove dead code completely; no commented-out code
4. **Security Awareness**: Prevent common vulnerabilities (XSS, SQL injection, command injection)
5. **Error Handling**: Handle errors at system boundaries; trust internal code

### Code Style

*[To be filled based on project language]*

```javascript
// Example for JavaScript/TypeScript:
// - Use 2 spaces for indentation
// - Use camelCase for variables and functions
// - Use PascalCase for classes and components
// - Use UPPER_SNAKE_CASE for constants
// - Prefer const over let, avoid var
// - Use async/await over callbacks
```

### Naming Conventions

- **Variables**: Descriptive, meaningful names
- **Functions**: Verb-based names describing action
- **Classes**: Noun-based names
- **Files**: *[To be filled: File naming convention]*
- **Tests**: *[To be filled: Test naming convention]*

### Comments

- Write self-documenting code; minimize comments
- Add comments only for non-obvious logic or business rules
- Keep comments up-to-date with code changes
- Avoid redundant comments that restate the code

---

## Git Practices

### Commit Messages

Follow conventional commit format:

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, no logic change)
- `refactor`: Code refactoring
- `test`: Test additions or changes
- `chore`: Build process or auxiliary tool changes

**Examples:**
```
feat(auth): add OAuth2 authentication flow

Implemented OAuth2 login with Google and GitHub providers.
Includes token refresh mechanism and secure session storage.

Closes #123
```

```
fix(api): resolve race condition in data fetching

Added proper locking mechanism to prevent concurrent updates
to shared cache state.
```

### Commit Best Practices

1. **Atomic Commits**: Each commit should represent one logical change
2. **Descriptive Messages**: Focus on "why" not just "what"
3. **Reference Issues**: Link commits to issues when applicable
4. **No Secrets**: Never commit credentials, API keys, or sensitive data

### Branch Naming

- Feature: `feature/<description>` or `claude/<session-id>`
- Bugfix: `fix/<description>`
- Hotfix: `hotfix/<description>`
- Refactor: `refactor/<description>`

### Push Strategy

- Always use: `git push -u origin <branch-name>`
- Claude branches must start with `claude/` and match session ID
- Retry failed pushes up to 4 times with exponential backoff (2s, 4s, 8s, 16s)
- Never force push to main/master

---

## Testing Guidelines

### Test Organization

*[To be filled: How tests are organized]*

### Testing Strategy

1. **Unit Tests**: Test individual functions/components in isolation
2. **Integration Tests**: Test interactions between components
3. **E2E Tests**: Test complete user workflows
4. **Coverage Goals**: *[To be filled: Coverage targets]*

### Running Tests

```bash
# [To be filled: Test execution commands]
# npm test
# pytest
# go test ./...
```

### Writing Tests

- Test behavior, not implementation
- Use descriptive test names
- Follow AAA pattern: Arrange, Act, Assert
- Mock external dependencies
- Keep tests independent and isolated

---

## Documentation Standards

### Code Documentation

- Document public APIs and exported functions
- Explain complex algorithms or business logic
- Keep documentation close to code
- Update docs when changing code

### README.md

Should include:
- Project description and purpose
- Quick start guide
- Installation instructions
- Basic usage examples
- Contribution guidelines
- License information

### Additional Documentation

- Architecture decisions (ADR format)
- API documentation
- User guides
- Deployment procedures

---

## AI Assistant Specific Guidelines

### General Behavior

1. **Read Before Writing**: Always read files before modifying them
2. **Use Specialized Tools**: Prefer Read/Edit/Write over bash for file operations
3. **No Emoji**: Don't use emojis unless explicitly requested
4. **Concise Communication**: Keep responses brief and focused
5. **Objective Guidance**: Provide factual, accurate information over validation

### Task Management

1. **Use TodoWrite**: Track multi-step tasks with TodoWrite tool
2. **Mark Progress**: Update task status in real-time
3. **One Task at a Time**: Only one task should be "in_progress"
4. **Complete Immediately**: Mark tasks completed as soon as finished

### Code Changes

1. **Minimal Changes**: Only change what's necessary for the task
2. **No Over-Engineering**: Avoid adding unrequested features
3. **Security First**: Watch for vulnerabilities
4. **Avoid Breaking Changes**: Maintain backward compatibility unless requested
5. **Delete Dead Code**: Remove unused code completely

### Exploration Strategy

- Use Task tool with Explore subagent for codebase exploration
- Use Grep for targeted searches with known patterns
- Use Glob for finding files by name patterns
- Read key files to understand structure

### Git Operations

- Create commits only when explicitly requested
- Follow commit message conventions
- Push to correct branch (claude/* for AI work)
- Never skip hooks or force push without permission
- Retry network failures with exponential backoff

---

## Common Tasks

### Adding a New Feature

1. Read relevant existing code
2. Plan implementation with TodoWrite
3. Write minimal code to satisfy requirements
4. Add/update tests
5. Update documentation
6. Commit with descriptive message
7. Push to feature branch

### Fixing a Bug

1. Understand the bug by reading code and tests
2. Reproduce the issue if possible
3. Identify root cause
4. Implement minimal fix
5. Add test to prevent regression
6. Commit with fix message
7. Push to branch

### Refactoring Code

1. Ensure tests exist and pass
2. Make incremental changes
3. Run tests after each change
4. Keep refactoring separate from feature work
5. Commit refactoring separately

### Updating Dependencies

1. Check for breaking changes in release notes
2. Update one dependency at a time
3. Run full test suite
4. Update code for breaking changes
5. Document any required changes

---

## Troubleshooting

### Common Issues

#### Build Failures
*[To be filled: Common build issues and solutions]*

#### Test Failures
*[To be filled: Common test issues and solutions]*

#### Git Issues
- **Push fails with 403**: Ensure branch starts with `claude/` and matches session ID
- **Merge conflicts**: Fetch latest changes, resolve conflicts manually
- **Detached HEAD**: Create a new branch from current state

#### Development Environment
*[To be filled: Common environment setup issues]*

### Getting Help

1. Check existing documentation
2. Search for similar issues in repository
3. Review recent changes for related work
4. Ask user for clarification when needed

---

## Maintenance Notes

This file should be updated when:
- Project structure changes significantly
- New conventions are adopted
- Development workflow changes
- New tools or frameworks are introduced
- Common issues and solutions are identified

**Last Updated**: 2025-11-23
**Last Updated By**: Claude AI Assistant
**Version**: 1.0.0

---

## Quick Reference

### Essential Commands
```bash
# [To be filled: Most commonly used commands]
# Example:
# npm run dev          # Start development server
# npm test            # Run tests
# npm run build       # Build for production
# npm run lint        # Run linter
```

### File References
- Configuration: *[To be filled]*
- Entry point: *[To be filled]*
- Main components: *[To be filled]*

### Important Patterns
*[To be filled: Key architectural patterns used in the project]*

---

## Notes for Future Updates

As the repository grows, update the following sections with specific information:
1. Fill in actual tech stack and dependencies
2. Document actual directory structure
3. Add specific coding standards for the chosen language
4. Include real commands for common tasks
5. Document actual testing framework and patterns
6. Add troubleshooting for real issues encountered
7. Update quick reference with actual commands

This living document should evolve with the project to remain useful and accurate.
