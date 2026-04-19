# DevinClone 🧠

[![npm version](https://badge.fury.io/js/devin-clone.svg)](https://badge.fury.io/js/devin-clone)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue.svg)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-20+-green.svg)](https://nodejs.org/)
[![Build Status](https://img.shields.io/badge/build-passing-brightgreen.svg)](#testing)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

> **DevinClone** is an autonomous coding agent inspired by Devin AI, built from scratch using TypeScript. It can plan, execute, and verify code tasks autonomously with self-correction capabilities.

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Architecture](#architecture)
- [Installation](#installation)
- [CLI Usage](#cli-usage)
- [API Reference](#api-reference)
- [Code Examples](#code-examples)
- [Testing](#testing)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

DevinClone is an intelligent coding assistant that can autonomously handle software development tasks. Unlike traditional coding tools, DevinClone uses a multi-phase approach:

1. **Task Decomposition** - Breaks complex tasks into manageable subtasks
2. **Smart Execution** - Executes tasks based on the selected operating mode
3. **Self-Correction** - Automatically detects and fixes errors
4. **Verification** - Validates code changes through syntax checking and tests

Whether you need to create a new feature, refactor existing code, fix bugs, or analyze a codebase, DevinClone provides the intelligence to handle it efficiently.

### Key Highlights

- 🚀 **Three Operating Modes**: Planning, Standard, and Edit modes for different use cases
- 🔄 **Self-Correction Loop**: Automatic error detection and fixing
- 📦 **File Operations**: Create, modify, delete, and read files
- ✅ **Verification Pipeline**: Syntax checking and test execution
- 🔍 **Project Analysis**: Scan and understand project structure
- 📜 **Task History**: Track all executed tasks and their outcomes
- 🎨 **Interactive CLI**: User-friendly command-line interface with colors

---

## Features

### 🎯 Planning Mode

Planning mode is designed for analyzing tasks and creating detailed execution plans **without** actually executing any code. This is useful when you want to:

- Understand the scope of a complex task before starting
- Review what files would be affected
- Estimate complexity and time requirements
- Generate a roadmap for implementation

**Use Cases:**
- Pre-implementation analysis
- Code review planning
- Dependency identification
- Complexity assessment

**Example Output:**
```
[PLANNING] Analysis for: Build a REST API for user management
- Reviewing project structure...
- Identifying dependencies...
- Creating implementation roadmap...
- Estimating complexity and time...
- Generating action items...
- Found 42 files in project
```

### ⚡ Standard Mode

Standard mode provides **full execution** with an integrated self-correction loop. The agent:

1. Decomposes the task into logical subtasks
2. Executes each subtask sequentially
3. Detects failures and attempts automatic correction
4. Verifies the final result

**Use Cases:**
- Feature implementation
- Bug fixing with auto-recovery
- Complete project scaffolding
- End-to-end task execution

**Self-Correction Types:**
- Syntax error fixes
- Missing import/dependency resolution
- Undefined variable handling
- Type mismatch corrections
- Logic review and adjustment

### ✏️ Edit Mode

Edit mode focuses on **targeted code modifications**. It provides precise control over file changes with built-in diff generation.

**Capabilities:**
- Create new files with content
- Modify existing files with diff tracking
- Delete files safely
- Read file contents

**Use Cases:**
- Quick file creation
- Surgical code modifications
- Batch file operations
- Content extraction

---

## Architecture

The DevinClone architecture follows a modular design with distinct components for each responsibility:

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                              DevinClone Core                                  │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                               │
│  ┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐          │
│  │   TaskManager   │    │    FileOps      │    │      Git        │          │
│  ├─────────────────┤    ├─────────────────┤    ├─────────────────┤          │
│  │ • startTask()   │    │ • createFile()  │    │ • initProject() │          │
│  │ • decomposeTask │    │ • modifyFile()  │    │ • commitChanges │          │
│  │ • executeSubtask│    │ • deleteFile()  │    │ • status()      │          │
│  │ • selfCorrect() │    │ • readFile()    │    │                 │          │
│  │ • verify()      │    │ • scanProject() │    │                 │          │
│  └────────┬────────┘    └────────┬────────┘    └─────────────────┘          │
│           │                      │                                            │
│           └──────────┬───────────┘                                            │
│                      │                                                        │
│           ┌──────────▼──────────┐                                             │
│           │      Planner       │                                             │
│           │  (Mode-based logic)│                                             │
│           └──────────┬──────────┘                                             │
│                      │                                                        │
│           ┌──────────▼──────────┐                                             │
│           │     Executor        │                                             │
│           │  (Task execution)  │                                             │
│           └─────────────────────┘                                             │
│                                                                               │
└──────────────────────────────────────────────────────────────────────────────┘
                                    │
                    ┌───────────────┼───────────────┐
                    ▼               ▼               ▼
            ┌───────────┐   ┌───────────┐   ┌───────────┐
            │  Planning │   │  Standard │   │   Edit    │
            │   Mode    │   │   Mode    │   │   Mode    │
            └───────────┘   └───────────┘   └───────────┘
```

### Component Description

| Component | Responsibility |
|-----------|----------------|
| **TaskManager** | Task lifecycle management, decomposition, and history tracking |
| **FileOps** | File system operations with diff generation |
| **Git** | Version control integration |
| **Planner** | Mode-specific execution logic |
| **Executor** | Task execution and self-correction |
| **Verifier** | Code validation and test execution |

### Data Flow

```
User Input → Mode Selection → Task Creation → Decomposition
                                    │
                    ┌───────────────┼───────────────┐
                    ▼               ▼               ▼
              Subtask 1      Subtask 2      Subtask N
                    │               │               │
                    └───────────────┼───────────────┘
                                    │
                                    ▼
                            Execution
                                    │
                    ┌───────────────┴───────────────┐
                    ▼                               ▼
               Success                          Failure
                    │                               │
                    ▼                    ┌──────────┴──────────┐
              Verification                ▼                     ▼
                    │              Self-Correction          Task Failed
                    │                     │
                    └──────────►──────────┘
                                    │
                                    ▼
                           Final Result
```

---

## Installation

### Prerequisites

- **Node.js**: v20.0.0 or higher
- **npm**: v10.0.0 or higher (or yarn/pnpm)
- **TypeScript**: v5.3.0 or higher (for development)

### Quick Install

```bash
# Install globally via npm
npm install -g devin-clone

# Or install locally in your project
npm install devin-clone
```

### Development Setup

```bash
# Clone the repository
git clone https://github.com/yourusername/devinclone.git
cd devinclone

# Install dependencies
npm install

# Build the project
npm run build

# Run tests
npm test

# Link for local development
npm link
```

### Verify Installation

```bash
# Check version
devin --version

# Or show help
devin --help
```

---

## CLI Usage

DevinClone provides a comprehensive command-line interface with multiple commands for all operations.

### Global Options

| Option | Description |
|--------|-------------|
| `-V, --version` | Output the version number |
| `-h, --help` | Display help information |

### Commands

#### Interactive Mode

Start the guided interactive mode with prompts.

```bash
devin interactive
devin i
```

**Features:**
- Guided mode selection
- Task input with validation
- Results display
- Continue/exit prompts

---

#### Execute Task

Execute a specific task with the selected mode.

```bash
devin execute "Create REST API for users"
devin e "Build user authentication system"
```

**Options:**
```
-m, --mode <mode>    Operating mode: planning|standard|edit (default: standard)
-v, --verbose        Enable verbose output
```

**Examples:**
```bash
# Standard mode (default)
devin execute "Create user service"

# Planning mode
devin execute "Analyze codebase structure" --mode planning

# Edit mode with verbose output
devin execute "Add error handling" --mode edit --verbose
```

---

#### File Operations

##### Create File

Create a new file with specified content.

```bash
devin create <file> <content>
devin c <file> <content>
```

**Examples:**
```bash
# Create a simple file
devin create src/index.ts "export const main = () => {};"

# Create with path
devin create config/app.json '{"name": "myapp"}'
```

> **Note:** For multi-line content, use a file path or escape newlines.

##### Modify File

Modify an existing file with new content.

```bash
devin modify <file> <content>
devin m <file> <content>
```

**Examples:**
```bash
# Modify existing file
devin modify src/app.ts "const app = express();"

# Full replacement
devin modify index.js "// New content"
```

##### Delete File

Delete a file from the project.

```bash
devin delete <file>
devin d <file>
```

**Examples:**
```bash
devin delete temp/test.ts
devin delete old-file.js
```

##### Read File

Read and display a file's content.

```bash
devin read <file>
devin r <file>
```

**Examples:**
```bash
devin read src/index.ts
devin read package.json
```

---

#### Project Operations

##### Scan Project

Scan and list project files.

```bash
devin scan
devin s
```

**Options:**
```
-p, --pattern <pattern>    File pattern to match (default: "**/*")
```

**Examples:**
```bash
# Scan all files
devin scan

# Scan TypeScript files only
devin scan --pattern "**/*.ts"

# Scan source files
devin scan --pattern "src/**/*"
```

##### Run Tests

Execute project tests.

```bash
devin test
devin t
```

**Examples:**
```bash
# Run all tests
devin test

# With npm
npm test
```

##### Verify Changes

Verify all code changes made during the session.

```bash
devin verify
```

**Output includes:**
- Overall pass/fail status
- Tests run vs passed
- List of errors if any

---

#### Git Operations

##### Initialize Repository

Initialize a new Git repository.

```bash
devin init
```

**Example:**
```bash
devin init
# ✓ Git repository initialized
```

##### Commit Changes

Commit staged changes with a message.

```bash
devin commit <message>
```

**Examples:**
```bash
devin commit "Add user authentication"
devin commit "Fix login bug"
devin commit "Refactor API handlers"
```

---

#### Status & History

##### Display Status

Show current agent status and statistics.

```bash
devin status
```

**Output:**
```
═══ DevinClone Status ═══

Mode: standard
Project: /path/to/project
Tasks completed: 5
Tasks failed: 0
```

##### Task History

Display history of all executed tasks.

```bash
devin history
```

**Output:**
```
═══ Task History ═══

✓ 1. Create user service
   Status: completed | ID: 1234567890-abc123
○ 2. Add authentication
   Status: in_progress | ID: 1234567890-def456
```

##### Execution Log

Display detailed execution log.

```bash
devin log
```

---

#### Help Commands

Display all available commands.

```bash
devin help-commands
```

**Output:**
```
═══ Available Commands ═══

  interactive, i     Start interactive mode
  execute, e <task>  Execute a specific task
  create, c <file> <content>  Create a file
  modify, m <file> <content>  Modify a file
  delete, d <file>  Delete a file
  read, r <file>    Read a file
  scan, s           Scan project files
  test, t           Run tests
  verify            Verify code changes
  init              Initialize git repo
  commit <msg>      Commit changes
  status            Show status
  history           Show task history
  log               Show execution log
```

---

## API Reference

### Constructor

```typescript
new DevinClone(config?: Partial<DevinCloneConfig>)
```

**Parameters:**

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `config.mode` | `Mode` | `Mode.STANDARD` | Operating mode |
| `config.projectPath` | `string` | `process.cwd()` | Project root path |
| `config.maxIterations` | `number` | `50` | Max self-correction loops |
| `config.autoVerify` | `boolean` | `true` | Auto-verify changes |
| `config.verbose` | `boolean` | `false` | Verbose logging |

**Example:**
```typescript
import { DevinClone, Mode } from 'devin-clone';

const devin = new DevinClone({
  mode: Mode.STANDARD,
  projectPath: '/path/to/project',
  maxIterations: 30,
  autoVerify: true,
  verbose: true
});
```

---

### Enums

#### Mode

```typescript
enum Mode {
  PLANNING = 'planning',
  STANDARD = 'standard',
  EDIT = 'edit'
}
```

---

### Interfaces

#### Task

```typescript
interface Task {
  id: string;                      // Unique task identifier
  description: string;            // Task description
  status: TaskStatus;              // Current status
  subtasks?: Task[];              // Decomposed subtasks
  codeChanges?: CodeChange[];      // Associated changes
  verificationResult?: VerificationResult;  // Verification output
}
```

#### CodeChange

```typescript
interface CodeChange {
  file: string;           // File path
  type: 'create' | 'modify' | 'delete';  // Change type
  oldContent?: string;   // Original content (for modify/delete)
  newContent?: string;   // New content (for create/modify)
  diff?: string;         // Generated diff
}
```

#### VerificationResult

```typescript
interface VerificationResult {
  passed: boolean;       // Overall pass status
  testsRun: number;      // Number of tests run
  testsPassed: number;   // Number of tests passed
  testsFailed: number;   // Number of tests failed
  errors: string[];      // List of errors
  output: string;        // Raw output
}
```

#### ExecutionResult

```typescript
interface ExecutionResult {
  success: boolean;      // Execution success status
  output: string;        // Execution output
  error?: string;        // Error message if failed
  duration: number;      // Execution duration in ms
}
```

---

### Methods

#### setMode(mode: Mode): void

Set the operating mode for subsequent operations.

```typescript
devin.setMode(Mode.PLANNING);
```

#### startTask(description: string): Promise<Task>

Start a new task with the given description.

```typescript
const task = await devin.startTask('Build REST API');
```

#### decomposeTask(task: Task): Promise<Task[]>

Decompose a task into logical subtasks.

```typescript
const subtasks = await devin.decomposeTask(task);
// Returns array of Task objects
```

#### executeSubtask(subtask: Task): Promise<ExecutionResult>

Execute a single subtask.

```typescript
const result = await devin.executeSubtask(subtask);
console.log(result.success);  // true/false
console.log(result.duration);  // execution time in ms
```

#### executeTask(taskDescription: string): Promise<Task>

Execute a complete task with all phases (decompose, execute, verify).

```typescript
const task = await devin.executeTask('Create user management system');
console.log(task.status);  // 'completed' | 'failed'
```

#### createFile(filePath: string, content: string): Promise<CodeChange>

Create a new file with content.

```typescript
const change = await devin.createFile('src/api.ts', 'export const api = {};');
console.log(change.type);  // 'create'
```

#### modifyFile(filePath: string, newContent: string): Promise<CodeChange>

Modify an existing file.

```typescript
const change = await devin.modifyFile('src/app.ts', 'const app = true;');
console.log(change.diff);  // Generated diff string
```

#### deleteFile(filePath: string): Promise<CodeChange>

Delete a file.

```typescript
const change = await devin.deleteFile('temp/file.ts');
console.log(change.type);  // 'delete'
```

#### readFile(filePath: string): Promise<string>

Read file content.

```typescript
const content = await devin.readFile('src/index.ts');
```

#### scanProject(patterns?: string[]): Promise<string[]>

Scan project for files matching patterns.

```typescript
const files = await devin.scanProject(['**/*.ts', '**/*.js']);
console.log(files.length);  // Number of files found
```

#### verify(codeChanges: CodeChange[]): Promise<VerificationResult>

Verify code changes.

```typescript
const result = await devin.verify(changes);
console.log(result.passed);  // true/false
```

#### runTests(): Promise<ExecutionResult>

Run project tests.

```typescript
const result = await devin.runTests();
console.log(result.success);  // true if tests passed
```

#### selfCorrect(task: Task, error: string): Promise<boolean>

Attempt automatic correction of an error.

```typescript
const corrected = await devin.selfCorrect(task, 'Syntax error');
console.log(corrected);  // true if correction applied
```

#### initProject(): Promise<void>

Initialize a Git repository.

```typescript
await devin.initProject();
```

#### commitChanges(message: string): Promise<void>

Commit changes to Git.

```typescript
await devin.commitChanges('Add new feature');
```

#### getHistory(): Task[]

Get all task history.

```typescript
const history = devin.getHistory();
```

#### getLog(): string[]

Get execution log entries.

```typescript
const logs = devin.getLog();
```

#### displayStatus(): void

Display agent status to console.

```typescript
devin.displayStatus();
```

---

## Code Examples

### Basic Usage

```typescript
import { DevinClone, Mode } from 'devin-clone';

// Create agent instance
const devin = new DevinClone({
  mode: Mode.STANDARD,
  verbose: true
});

// Execute a task
async function main() {
  const task = await devin.executeTask('Create a REST API for blog posts');
  
  if (task.status === 'completed') {
    console.log('Task completed successfully!');
  } else {
    console.error('Task failed:', task);
  }
}

main();
```

### Planning Mode Example

```typescript
import { DevinClone, Mode } from 'devin-clone';

const devin = new DevinClone({ mode: Mode.PLANNING });

async function analyzeProject() {
  console.log('Analyzing project for new feature...\n');
  
  const task = await devin.executeTask(
    'Build a real-time chat application with WebSocket support'
  );
  
  // Get the analysis output
  console.log('\nAnalysis Complete:');
  console.log(`Status: ${task.status}`);
  console.log(`Subtasks created: ${task.subtasks?.length || 0}`);
  
  // View execution log for details
  const logs = devin.getLog();
  logs.forEach(log => console.log(log));
}

analyzeProject();
```

### Edit Mode Example

```typescript
import { DevinClone, Mode } from 'devin-clone';

const devin = new DevinClone({ 
  mode: Mode.EDIT,
  projectPath: '/my/project'
});

async function editFiles() {
  // Create a new file
  const newFile = await devin.createFile(
    'src/utils/helpers.ts',
    `export const formatDate = (date: Date): string => {
  return date.toISOString().split('T')[0];
};

export const capitalize = (str: string): string => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};
`
  );
  console.log('Created:', newFile.file);
  
  // Modify the file
  const modified = await devin.modifyFile(
    'src/utils/helpers.ts',
    `export const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat('en-US').format(date);
};

export const capitalize = (str: string): string => {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

export const truncate = (str: string, length: number): string => {
  return str.length > length ? str.slice(0, length) + '...' : str;
};
`
  );
  console.log('Modified:', modified.file);
  console.log('Diff preview:', modified.diff?.slice(0, 100));
  
  // Verify changes
  const result = await devin.verify([modified]);
  console.log('Verification:', result.passed ? 'PASSED' : 'FAILED');
}

editFiles();
```

### Advanced: Custom Workflow

```typescript
import { DevinClone, Mode } from 'devin-clone';

class CustomDevinWorkflow {
  private devin: DevinClone;
  
  constructor(projectPath: string) {
    this.devin = new DevinClone({
      projectPath,
      mode: Mode.STANDARD,
      maxIterations: 100,
      autoVerify: true,
      verbose: true
    });
  }
  
  async buildFeature(featureName: string, files: string[]) {
    console.log(`\nBuilding feature: ${featureName}\n`);
    
    // Phase 1: Planning
    this.devin.setMode(Mode.PLANNING);
    const plan = await this.devin.executeTask(`Plan ${featureName} implementation`);
    console.log('Plan created:', plan.subtasks?.length, 'subtasks');
    
    // Phase 2: Implementation
    this.devin.setMode(Mode.STANDARD);
    const implementation = await this.devin.executeTask(
      `Implement ${featureName} across ${files.length} files`
    );
    
    // Phase 3: Verification
    const changes = this.devin.getHistory().flatMap(t => t.codeChanges || []);
    if (changes.length > 0) {
      const verification = await this.devin.verify(changes);
      console.log('Verification:', verification.passed ? 'PASSED' : 'FAILED');
    }
    
    // Phase 4: Git commit
    await this.devin.initProject();
    await this.devin.commitChanges(`feat: implement ${featureName}`);
    
    return {
      plan,
      history: this.devin.getHistory(),
      logs: this.devin.getLog()
    };
  }
}

// Usage
const workflow = new CustomDevinWorkflow('/path/to/project');
const result = await workflow.buildFeature('User Authentication', [
  'src/auth/login.ts',
  'src/auth/logout.ts',
  'src/auth/middleware.ts'
]);
```

### Error Handling

```typescript
import { DevinClone, Mode } from 'devin-clone';

const devin = new DevinClone({ verbose: true });

async function safeExecute(taskDescription: string) {
  try {
    const task = await devin.executeTask(taskDescription);
    
    if (task.status === 'completed') {
      console.log('✓ Task completed');
      
      if (task.verificationResult) {
        const { testsPassed, testsRun } = task.verificationResult;
        console.log(`✓ Tests: ${testsPassed}/${testsRun}`);
      }
    } else {
      console.log('✗ Task failed');
      
      // Access error details from logs
      const logs = devin.getLog().filter(l => l.includes('[ERROR]'));
      logs.forEach(log => console.log(log));
    }
    
    return task;
  } catch (error) {
    console.error('Unexpected error:', error);
    throw error;
  }
}

await safeExecute('Create error handling middleware');
```

---

## Testing

DevinClone includes a comprehensive test suite using Jest.

### Run All Tests

```bash
# Run all tests
npm test

# Run with coverage
npm test -- --coverage

# Run specific test file
npm test -- src/index.test.ts
```

### Test Structure

```
src/
├── index.test.ts      # Core functionality tests
├── index.ts           # Main implementation
└── cli.ts            # CLI implementation
```

### Test Results

The test suite validates:

| Category | Tests | Description |
|----------|-------|-------------|
| Task Management | ✓ | Task creation, decomposition, execution |
| File Operations | ✓ | Create, modify, delete, read operations |
| Mode Switching | ✓ | Planning, Standard, Edit modes |
| Verification | ✓ | Code validation and syntax checking |
| Git Integration | ✓ | Init, add, commit operations |
| Error Handling | ✓ | Self-correction and error recovery |
| CLI Commands | ✓ | All command-line interface functions |

### Sample Test Output

```
 PASS  src/index.test.ts
  DevinClone
    ✓ should create instance with default config
    ✓ should create instance with custom config
    ✓ should set mode correctly
    ✓ should start task with unique ID
    ✓ should decompose create task correctly
    ✓ should decompose fix task correctly
    ✓ should decompose refactor task correctly
    ✓ should decompose test task correctly
    ✓ should add subtasks to task
    ✓ should execute subtask successfully
    ✓ should execute subtask with error
    ✓ should create file
    ✓ should modify file with diff
    ✓ should read file
    ✓ should scan project files
    ✓ should verify valid changes
    ✓ should verify file syntax
    ✓ should return false for basic syntax check
    ✓ should run tests (no tests)
    ✓ should self-correct syntax error
    ✓ should self-correct missing import
    ✓ should self-correct undefined error
    ✓ should self-correct type error
    ✓ should execute task with planning mode
    ✓ should execute task with standard mode
    ✓ should execute task with edit mode
    ✓ should init project
    ✓ should commit changes
    ✓ should not commit with no changes
    ✓ should get task history
    ✓ should get execution log
    ✓ should display status

Test Suites: 1 passed, 1 total
Tests:       32 passed, 32 total
Snapshots:   0 total
Time:        3.456s
```

---

## Contributing

Contributions are welcome! Please follow these guidelines:

### Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/yourusername/devinclone.git`
3. Create a branch: `git checkout -b feature/your-feature-name`
4. Make your changes
5. Run tests: `npm test`
6. Commit your changes: `git commit -m 'Add feature'`
7. Push to the branch: `git push origin feature/your-feature-name`
8. Open a Pull Request

### Code Style

- Use TypeScript for all new code
- Follow existing code formatting
- Add tests for new features
- Update documentation as needed

### Reporting Issues

Please report bugs via GitHub Issues with:
- Node.js and npm versions
- DevinClone version
- Minimal reproduction code
- Expected vs actual behavior

---

## License

MIT License - see [LICENSE](LICENSE) file for details.

---

## Acknowledgments

- Inspired by [Devin AI](https://devin.ai/) - the first AI software engineer
- Built with TypeScript, Node.js, and modern CLI tooling
- Thanks to all contributors and the open-source community

---

<div align="center">

**DevinClone** - Your Autonomous Coding Assistant

*Built with ❤️ for developers*

</div>
