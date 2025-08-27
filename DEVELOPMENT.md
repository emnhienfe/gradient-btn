# Development Guide

This document outlines the development workflow, code quality standards, and tools used in this project.

## 🚀 Development Workflow

### Prerequisites

- Node.js 18+
- pnpm (recommended)
- VS Code with recommended extensions

### Initial Setup

1. **Clone and install dependencies**

   ```bash
   git clone <repository-url>
   cd gradient-btn
   pnpm install
   ```

2. **Install VS Code extensions**
   - Prettier - Code formatter
   - ESLint
   - Tailwind CSS IntelliSense
   - TypeScript and JavaScript Language Features

### Daily Development

1. **Start development server**

   ```bash
   pnpm dev
   ```

2. **Make your changes**
   - Write code following the established patterns
   - Use TypeScript for type safety
   - Follow the component structure

3. **Before committing**

   ```bash
   # Check if everything is properly formatted and valid
   pnpm check

   # Or fix issues automatically
   pnpm check:fix
   ```

## 🔧 Code Quality Tools

### ESLint Configuration

Our ESLint configuration enforces:

- **Quote Consistency**: Double quotes for strings and JSX
- **Semicolon Consistency**: Always use semicolons
- **Import/Export Consistency**: Organized imports with alphabetical sorting
- **React Best Practices**: JSX formatting, hooks rules, component standards
- **TypeScript Standards**: Type safety, consistent imports
- **General Code Style**: Spacing, indentation, line length (80 chars)

### Prettier Configuration

Prettier automatically formats code with:

- **Double quotes** for strings
- **2-space indentation**
- **80 character line length**
- **Trailing commas** for multiline structures
- **Consistent spacing** around operators and brackets

### Git Hooks (Husky)

#### Pre-commit Hook

Automatically runs before each commit:

1. **Formats code** with Prettier
2. **Checks formatting** consistency
3. **Runs ESLint** for code quality
4. **Type checks** with TypeScript

#### Pre-push Hook

Runs before pushing to remote:

1. **Lints code** with ESLint
2. **Type checks** with TypeScript
3. **Builds project** to catch build errors

#### Commit-msg Hook

Enforces conventional commit format:

- `feat: add new feature`
- `fix: fix a bug`
- `docs: update documentation`
- `style: formatting changes`
- `refactor: code refactoring`
- `perf: performance improvements`
- `test: add or update tests`
- `chore: maintenance tasks`

## 📝 Code Standards

### File Naming

- **Components**: PascalCase (e.g., `GradientButton.tsx`)
- **Utilities**: camelCase (e.g., `utils.ts`)
- **CSS Modules**: PascalCase with `.module.css` (e.g., `Button.module.css`)

### Import/Export Order

1. **Built-in modules** (Node.js, React)
2. **External packages** (third-party libraries)
3. **Internal modules** (project-specific)
4. **Relative imports** (same directory level)
5. **Index files**

### Component Structure

```tsx
// 1. Imports (built-in, external, internal, relative)
import React from "react";
import { Button } from "@/components/ui/button";
import styles from "./Component.module.css";

// 2. Types/Interfaces
interface ComponentProps {
  // props definition
}

// 3. Component
export const Component: React.FC<ComponentProps> = ({ prop }) => {
  // component logic

  return (
    // JSX
  );
};
```

### CSS Modules Usage

```tsx
import styles from "./Component.module.css";

// Use with className
<div className={styles.container}>
  <span className={styles.text}>Content</span>
</div>

// Combine with Tailwind
<div className={`${styles.container} bg-white p-4`}>
```

## 🚨 Common Issues & Solutions

### ESLint Errors

#### Quote Consistency

```tsx
// ❌ Wrong
const message = "Hello world";
const element = <div className="container">Content</div>;

// ✅ Correct
const message = "Hello world";
const element = <div className="container">Content</div>;
```

#### Import Organization

```tsx
// ❌ Wrong - mixed order
import { useState } from "react";
import styles from "./styles.module.css";
import { Button } from "@/components/ui/button";

// ✅ Correct - organized order
import { useState } from "react";
import { Button } from "@/components/ui/button";
import styles from "./styles.module.css";
```

### Prettier Issues

#### Line Length

```tsx
// ❌ Too long
const veryLongComponentName = (
  <VeryLongComponentName
    prop1={value1}
    prop2={value2}
    prop3={value3}
    prop4={value4}
  />
);

// ✅ Properly formatted
const veryLongComponentName = (
  <VeryLongComponentName
    prop1={value1}
    prop2={value2}
    prop3={value3}
    prop4={value4}
  />
);
```

## 🔄 Git Workflow

### Making Changes

1. **Create feature branch**

   ```bash
   git checkout -b feat/your-feature-name
   ```

2. **Make changes and commit**

   ```bash
   git add .
   git commit -m "feat(component): add new gradient button variant"
   ```

3. **Push and create PR**
   ```bash
   git push origin feat/your-feature-name
   ```

### Commit Message Format

```
<type>(<scope>): <description>

Examples:
feat(button): add new gradient variant
fix(layout): resolve responsive breakpoint issue
docs(readme): update installation instructions
style(global): fix quote consistency
refactor(utils): simplify gradient generation
```

## 🛠️ Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint
- `pnpm lint:fix` - Fix ESLint issues automatically
- `pnpm type-check` - Run TypeScript type checking
- `pnpm format` - Format code with Prettier
- `pnpm format:check` - Check code formatting
- `pnpm check` - Run all quality checks
- `pnpm check:fix` - Fix all issues automatically

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [shadcn/ui Documentation](https://ui.shadcn.com/)
- [ESLint Rules](https://eslint.org/docs/rules/)
- [Prettier Options](https://prettier.io/docs/en/options.html)
- [Conventional Commits](https://www.conventionalcommits.org/)
