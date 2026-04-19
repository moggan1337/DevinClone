# DevinClone

> Autonomous coding agent powered by AI - Plan, Execute, Verify, and Self-Correct

![DevinClone Banner](https://img.shields.io/badge/DevinClone-v1.0-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-green)
![License](https://img.shields.io/badge/License-MIT-yellow)

DevinClone is an autonomous coding agent inspired by Devin AI. It can understand tasks, decompose them into subtasks, execute code changes, verify results, and self-correct when errors occur.

## 🚀 Features

- **🧠 Autonomous Task Completion** - Describe what you want to build, and DevinClone handles the rest
- **🔄 Self-Correction Loop** - Automatically detects and fixes errors during execution
- **✅ Code Verification** - Runs syntax checks and tests to ensure correctness
- **🧩 Task Decomposition** - Breaks complex tasks into manageable subtasks
- **🎯 Multiple Modes** - Planning, Standard, and Edit modes for different workflows
- **📝 Full CLI Interface** - Intuitive command-line interface with interactive mode
- **🔍 Project Analysis** - Scans and understands project structure
- **📦 Git Integration** - Commit changes directly from the agent

## 📋 Modes

### Planning Mode
Analyze tasks and create detailed execution plans without executing code. Perfect for understanding complex requirements before implementation.

### Standard Mode
Full execution with self-correction. The agent will:
1. Decompose the task
2. Execute subtasks
3. Verify results
4. Self-correct if errors occur

### Edit Mode
Make targeted code modifications with verification. Ideal for focused changes to existing files.

## 🛠️ Installation

```bash
# Clone or navigate to the project
cd ~/DevinClone

# Install dependencies
npm install

# Build TypeScript
npm run build

# Link for global use (optional)
npm link
```

## 🚀 Quick Start

### Interactive Mode (Recommended for beginners)
```bash
npx ts-node src/cli.ts interactive
# or after building
devin interactive
```

### Execute a Task
```bash
devin execute "Create a REST API endpoint for user authentication"
```

### Scan Project
```bash
devin scan
```

## 📖 Usage

### CLI Commands

| Command | Alias | Description |
|---------|-------|-------------|
| `devin interactive` | `i` | Start interactive guided mode |
| `devin execute <task>` | `e` | Execute a specific task |
| `devin create <file> <content>` | `c` | Create a new file |
| `devin modify <file> <content>` | `m` | Modify an existing file |
| `devin delete <file>` | `d` | Delete a file |
| `devin read <file>` | `r` | Read file content |
| `devin scan` | `s` | Scan project files |
| `devin test` | `t` | Run project tests |
| `devin verify` | - | Verify code changes |
| `devin init` | - | Initialize git repository |
| `devin commit <message>` | - | Commit changes |
| `devin status` | - | Display agent status |
| `devin history` | - | Show task history |
| `devin log` | - | Show execution log |

### Programmatic Usage

```typescript
import { DevinClone, Mode } from './src/index';

// Create agent instance
const devin = new DevinClone({
  projectPath: './my-project',
  mode: Mode.STANDARD,
  verbose: true,
  autoVerify: true
});

// Execute a task
const task = await devin.executeTask('Build a user registration API');

// Create files
await devin.createFile('src/api/user.ts', `
export interface User {
  id: string;
  email: string;
  name: string;
}

export async function createUser(data: Partial<User>): Promise<User> {
  // Implementation
  return { id: '1', email: data.email!, name: data.name! };
}
`);

// Modify files
const newContent = `// Updated content
export const VERSION = '2.0';`;
await devin.modifyFile('config.ts', newContent);

// Scan project
const files = await devin.scanProject(['**/*.ts']);
console.log(`Found ${files.length} TypeScript files`);

// Run tests
const result = await devin.runTests();

// Verify changes
const verification = await devin.verify(codeChanges);
if (verification.passed) {
  console.log('All checks passed!');
}

// Git operations
await devin.initProject();
await devin.commitChanges('feat: Add user API');

// Get execution history
const history = devin.getHistory();
const log = devin.getLog();
```

### Mode Selection

```typescript
// Set mode programmatically
devin.setMode(Mode.PLANNING);  // Analyze without executing
devin.setMode(Mode.STANDARD);  // Full execution with self-correction
devin.setMode(Mode.EDIT);      // Targeted edits

// Via CLI
devin execute "fix bug" --mode planning
```

## 🔧 Configuration

### DevinCloneConfig

```typescript
interface DevinCloneConfig {
  mode: Mode;           // Operating mode (default: STANDARD)
  projectPath: string;  // Target project directory (default: cwd)
  maxIterations: number; // Max self-correction attempts (default: 50)
  autoVerify: boolean;  // Auto-verify after changes (default: true)
  verbose: boolean;    // Detailed logging (default: false)
}
```

## 🏗️ Architecture

```
DevinClone
├── Task Management
│   ├── Task decomposition
│   ├── Subtask execution
│   └── Status tracking
├── Code Operations
│   ├── File creation/modification/deletion
│   ├── Project scanning
│   └── Syntax verification
├── Self-Correction
│   ├── Error detection
│   ├── Root cause analysis
│   └── Automatic fixes
├── Verification
│   ├── Syntax checking
│   ├── Test execution
│   └── Result reporting
└── Git Integration
    ├── Repository initialization
    ├── Change staging
    └── Committing
```

## 📊 Task Lifecycle

```
┌─────────────┐
│   START     │
└──────┬──────┘
       ▼
┌─────────────┐
│  DECOMPOSE   │ ──► Break into subtasks
└──────┬──────┘
       ▼
┌─────────────┐
│   EXECUTE   │ ──► Run each subtask
└──────┬──────┘
       ▼
┌─────────────┐
│   VERIFY    │ ──► Check for errors
└──────┬──────┘
       ▼
   ┌───────┐
   │Error? │──Yes──► SELF-CORRECT ──► Retry
   └───────┘
       │No
       ▼
┌─────────────┐
│  COMPLETED  │
└─────────────┘
```

## 🔍 Examples

### Example 1: Build a REST API

```bash
# Interactive mode
devin interactive

# Or direct command
devin execute "Create a REST API with Express.js for a blog with posts and comments"
```

### Example 2: Fix a Bug

```bash
devin execute "Fix the memory leak in the data processing module"
```

### Example 3: Refactor Code

```bash
devin execute "Refactor the authentication module to use dependency injection"
```

### Example 4: Create Files

```bash
# Create a new service file
devin create src/services/user.service.ts "export class UserService { ... }"

# Modify existing file
devin modify src/config.ts "export const CONFIG = { version: '2.0' }"
```

## 🔒 Safety

- **Backup**: Always commit changes before major operations
- **Verification**: All changes are syntax-checked before completion
- **Logging**: Full execution log for debugging and audit trails
- **Git Integration**: Changes can be tracked and reverted

## 🧪 Testing

```bash
# Run tests
npm test

# Or via CLI
devin test
```

## 📝 Development

```bash
# Build
npm run build

# Watch mode
npx tsc --watch

# Run without building
npm run dev

# CLI without building
npm run dev:cli
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit issues and pull requests.

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- Inspired by Devin AI
- Built with TypeScript
- Powered by Node.js

---

**DevinClone v1.0** - Your autonomous coding assistant
