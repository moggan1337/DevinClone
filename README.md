# DevinClone 🧠

**Autonomous Coding Agent** - Like Devin AI, built from scratch.

## Features

- **🎯 Planning Mode** - Analyze tasks without executing
- **⚡ Standard Mode** - Full execution with self-correction
- **✏️ Edit Mode** - Targeted code modifications
- **🔄 Task Decomposition** - Break complex tasks into subtasks
- **✅ Verification** - Syntax checking and test execution
- **🔍 Self-Correction** - Automatic error detection and fixes
- **📦 Git Integration** - Init, add, commit operations

## Installation

```bash
npm install devinclone
```

## CLI Usage

```bash
# Interactive mode
devin interactive

# Execute task
devin execute "Create REST API for users"

# File operations
devin create src/api.ts "content"
devin modify src/api.ts "new content"
devin read src/api.ts

# Project tools
devin scan
devin test
devin verify
devin status
devin history
```

## Modes

### Planning Mode
Analyzes the task and creates a step-by-step plan without executing code.

```typescript
const devin = new DevinClone({ mode: 'planning' });
await devin.analyze('Build a chat app');
```

### Standard Mode
Full execution with self-correction loop.

```typescript
const devin = new DevinClone({ mode: 'standard' });
await devin.execute('Build a chat app');
```

### Edit Mode
Targeted file modifications.

```typescript
const devin = new DevinClone({ mode: 'edit' });
await devin.editFile('src/app.ts', 'add authentication');
```

## Architecture

```
┌────────────────────────────────────────┐
│              DevinClone                │
├────────────────────────────────────────┤
│  TaskManager  │  FileOps  │  Git      │
│  Planner     │  Executor │  Verify   │
│  SelfCorrector                        │
└────────────────────────────────────────┘
```

## Testing

```bash
npm test
# 17 passing tests
```

## License

MIT
