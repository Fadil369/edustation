# Contributing to BrainSAIT Edustation

Thank you for your interest in contributing to BrainSAIT Edustation! This document provides guidelines for contributing to the project.

## 🌟 Ways to Contribute

- **Bug Reports**: Report issues or bugs you encounter
- **Feature Requests**: Suggest new features or improvements
- **Code Contributions**: Submit pull requests with bug fixes or features
- **Documentation**: Improve or translate documentation
- **Testing**: Help test new features and report feedback

## 🚀 Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn
- Git

### Setup Development Environment

1. **Fork the repository**
   ```bash
   # Click the "Fork" button on GitHub
   ```

2. **Clone your fork**
   ```bash
   git clone https://github.com/YOUR_USERNAME/edustation.git
   cd edustation
   ```

3. **Add upstream remote**
   ```bash
   git remote add upstream https://github.com/Fadil369/edustation.git
   ```

4. **Install dependencies**
   ```bash
   npm install
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```

## 📝 Development Workflow

### 1. Create a Branch

Create a branch for your work:
```bash
git checkout -b feature/your-feature-name
# or
git checkout -b fix/bug-description
```

Branch naming convention:
- `feature/` - New features
- `fix/` - Bug fixes
- `docs/` - Documentation updates
- `refactor/` - Code refactoring
- `test/` - Test additions or updates

### 2. Make Changes

- Write clean, readable code
- Follow existing code style
- Add comments for complex logic
- Update documentation as needed

### 3. Test Your Changes

```bash
# Build the project
npm run build

# Run linter
npm run lint

# Run tests (when available)
npm test
```

### 4. Commit Your Changes

We follow [Conventional Commits](https://www.conventionalcommits.org/):

```bash
git commit -m "feat: add new AI tutoring feature"
git commit -m "fix: resolve build error in agents"
git commit -m "docs: update README with Arabic translation"
```

Commit types:
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation only
- `style:` - Formatting, missing semi-colons, etc.
- `refactor:` - Code refactoring
- `test:` - Adding tests
- `chore:` - Maintenance tasks

### 5. Push and Create Pull Request

```bash
git push origin feature/your-feature-name
```

Then create a Pull Request on GitHub with:
- Clear title and description
- Reference any related issues
- Screenshots for UI changes
- Test results

## 🎨 Code Style Guidelines

### TypeScript/JavaScript

- Use TypeScript for all new code
- Use functional components with hooks
- Prefer `const` over `let`
- Use meaningful variable names
- Add JSDoc comments for functions

```typescript
/**
 * Generate a personalized learning path for a student
 * @param userId - The student's unique identifier
 * @param goal - The learning objective
 * @returns Promise with the generated learning path
 */
async function generatePath(userId: string, goal: string): Promise<LearningPath> {
  // Implementation
}
```

### React Components

- One component per file
- Use TypeScript interfaces for props
- Keep components focused and small
- Use composition over inheritance

```tsx
interface ButtonProps {
  label: string
  onClick: () => void
  variant?: 'primary' | 'secondary'
}

export function Button({ label, onClick, variant = 'primary' }: ButtonProps) {
  return (
    <button onClick={onClick} className={`btn btn-${variant}`}>
      {label}
    </button>
  )
}
```

### CSS/Styling

- Use Tailwind CSS utility classes
- Follow mobile-first approach
- Ensure RTL support for Arabic
- Maintain accessibility standards

## 🧪 Testing Guidelines

- Write tests for new features
- Maintain or improve code coverage
- Test edge cases
- Test both Arabic and English interfaces

## 📚 Documentation

- Update README.md for major changes
- Add JSDoc comments for functions
- Update AI_AGENT.md for agent changes
- Include examples in documentation

## 🌍 Localization

When adding text:
- Support both English and Arabic
- Use i18n keys, not hardcoded strings
- Test RTL layout
- Maintain cultural sensitivity

## 🔒 Security

- Never commit API keys or secrets
- Use environment variables for configuration
- Follow PDPL/GDPR compliance
- Report security issues privately to security@brainsait.com

## 🐛 Bug Reports

When reporting bugs, include:
- Clear description
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable
- Browser/OS information
- Console errors

## 💡 Feature Requests

When suggesting features:
- Clear use case description
- Expected benefits
- Potential implementation approach
- Mockups or examples (optional)

## 📋 Pull Request Checklist

Before submitting:
- [ ] Code builds without errors
- [ ] Linter passes
- [ ] Tests pass (when available)
- [ ] Documentation updated
- [ ] Commit messages follow convention
- [ ] Branch is up to date with main
- [ ] No merge conflicts
- [ ] Changes are focused and minimal

## 🤝 Code Review Process

1. Maintainers will review your PR
2. Address any requested changes
3. Once approved, PR will be merged
4. Your contribution will be acknowledged

## 📞 Getting Help

- **Discord**: [BrainSAIT Community](https://discord.gg/brainsait)
- **Email**: support@brainsait.com
- **Issues**: [GitHub Issues](https://github.com/Fadil369/edustation/issues)

## 🏆 Recognition

Contributors will be:
- Listed in CONTRIBUTORS.md
- Mentioned in release notes
- Invited to contributor events

## 📄 License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

**Thank you for contributing to BrainSAIT Edustation!**

Together, we're building the future of AI-powered education. 🎓✨
