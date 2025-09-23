# Version Control Guide

## Branch Structure

### Main Branches
- **`main`** - Production-ready, stable code
- **`development`** - Integration branch for features
- **`v1.0`** - Tagged release of version 1.0

### Feature Branches
- **`feature/*`** - New features (e.g., `feature/user-authentication`)
- **`hotfix/*`** - Critical bug fixes (e.g., `hotfix/security-patch`)
- **`release/*`** - Release preparation (e.g., `release/v1.1.0`)

## Workflow

### 1. Starting New Development
```bash
# Switch to development branch
git checkout development
git pull origin development

# Create feature branch
git checkout -b feature/your-feature-name
```

### 2. Working on Features
```bash
# Make your changes
git add .
git commit -m "Add: Description of changes"

# Push feature branch
git push origin feature/your-feature-name
```

### 3. Merging Features
```bash
# Switch to development
git checkout development

# Merge feature
git merge feature/your-feature-name

# Push development
git push origin development

# Delete feature branch
git branch -d feature/your-feature-name
git push origin --delete feature/your-feature-name
```

### 4. Creating Releases
```bash
# Switch to main
git checkout main
git pull origin main

# Merge development
git merge development

# Create version tag
git tag -a v1.1.0 -m "Release version 1.1.0"

# Push main and tags
git push origin main
git push origin --tags
```

### 5. Hotfixes
```bash
# Create hotfix from main
git checkout main
git checkout -b hotfix/critical-bug-fix

# Make fixes and commit
git add .
git commit -m "Fix: Critical bug description"

# Merge to main and development
git checkout main
git merge hotfix/critical-bug-fix
git push origin main

git checkout development
git merge hotfix/critical-bug-fix
git push origin development
```

## Version Numbering

### Semantic Versioning (SemVer)
- **MAJOR** - Breaking changes
- **MINOR** - New features (backward compatible)
- **PATCH** - Bug fixes (backward compatible)

### Examples:
- `v1.0.0` - Initial release
- `v1.1.0` - New features added
- `v1.1.1` - Bug fixes
- `v2.0.0` - Breaking changes

## Commit Message Convention

### Format:
```
type(scope): description

body (optional)

footer (optional)
```

### Types:
- **feat** - New feature
- **fix** - Bug fix
- **docs** - Documentation changes
- **style** - Code style changes
- **refactor** - Code refactoring
- **test** - Test changes
- **chore** - Build/tool changes

### Examples:
```
feat(auth): add user authentication system
fix(qr): resolve QR code generation error
docs(readme): update installation instructions
```

## Current Status

- **v1.0** - Initial release with core QR generation
- **development** - Active development branch
- **main** - Production-ready code

## Next Steps

1. Create feature branches for new development
2. Use pull requests for code review
3. Tag releases with semantic versioning
4. Keep development branch updated
