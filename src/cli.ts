#!/usr/bin/env node

/**
 * DevinClone CLI
 * Command-line interface for the autonomous coding agent
 */

import { DevinClone, Mode } from './index';
import * as commander from 'commander';
import chalk from 'chalk';
import * as fs from 'fs-extra';
import * as path from 'path';
import inquirer from 'inquirer';

const program = new commander.Command();

/**
 * Display ASCII art banner
 */
function displayBanner(): void {
  console.log(chalk.cyan(`
  ╔═══════════════════════════════════════════════════════╗
  ║                                                       ║
  ║   ██████╗ ███████╗███████╗██╗███████╗████████╗        ║
  ║   ██╔══██╗██╔════╝██╔════╝██║██╔════╝██╔════╝        ║
  ║   ██║  ██║█████╗  ███████╗██║█████╗  ██║               ║
  ║   ██║  ██║██╔══╝  ╚════██║██║██╔══╝  ██║               ║
  ║   ██████╔╝███████╗███████║██║███████╗██║               ║
  ║   ╚═════╝ ╚══════╝╚══════╝╚═╝╚══════╝╚═╝               ║
  ║                                                       ║
  ║   Autonomous Coding Agent v1.0                       ║
  ║   Your AI-powered coding assistant                    ║
  ║                                                       ║
  ╚═══════════════════════════════════════════════════════╝
  `));
}

/**
 * Initialize CLI
 */
async function initializeCLI(): Promise<void> {
  displayBanner();
  
  program
    .name('devin')
    .description('DevinClone - Autonomous coding agent')
    .version('1.0.0');
}

/**
 * Interactive mode
 */
async function interactiveMode(devin: DevinClone): Promise<void> {
  console.log(chalk.green('\nWelcome to DevinClone interactive mode!'));
  console.log('Type your task description or commands.\n');
  
  const questions = [
    {
      type: 'list',
      name: 'mode',
      message: 'Select operating mode:',
      choices: [
        { name: 'Planning - Analyze and plan without executing', value: 'planning' },
        { name: 'Standard - Full execution with self-correction', value: 'standard' },
        { name: 'Edit - Make targeted code modifications', value: 'edit' }
      ]
    },
    {
      type: 'input',
      name: 'task',
      message: 'Enter your task (or "exit" to quit):',
      validate: (input: string) => {
        if (input.toLowerCase() === 'exit') return true;
        return input.length > 0 || 'Please enter a task description';
      }
    }
  ];
  
  let continueLoop = true;
  
  while (continueLoop) {
    const answers = await inquirer.prompt(questions);
    
    if (answers.task.toLowerCase() === 'exit') {
      continueLoop = false;
      console.log(chalk.yellow('\nGoodbye!'));
      break;
    }
    
    // Set mode
    const mode = answers.mode as Mode;
    devin.setMode(mode);
    
    // Execute task
    console.log(chalk.blue('\nExecuting task...\n'));
    const task = await devin.executeTask(answers.task);
    
    // Display results
    console.log(chalk.bold('\n═══ Results ═══\n'));
    console.log(`Status: ${task.status === 'completed' ? chalk.green('✓ Completed') : chalk.red('✗ Failed')}`);
    console.log(`Subtasks: ${task.subtasks?.length || 0}`);
    
    if (task.verificationResult) {
      console.log(`\nVerification: ${task.verificationResult.passed ? chalk.green('PASSED') : chalk.red('FAILED')}`);
      console.log(`Tests: ${task.verificationResult.testsPassed}/${task.verificationResult.testsRun}`);
    }
    
    // Show options to continue
    const continueQuestion = await inquirer.prompt([
      {
        type: 'confirm',
        name: 'continue',
        message: 'Execute another task?',
        default: true
      }
    ]);
    
    if (!continueQuestion.continue) {
      continueLoop = false;
      console.log(chalk.yellow('\nGoodbye!'));
    }
  }
}

/**
 * Setup CLI commands
 */
function setupCommands(devin: DevinClone): void {
  // Interactive mode
  program
    .command('interactive')
    .alias('i')
    .description('Start interactive mode')
    .action(() => {
      interactiveMode(devin);
    });

  // Execute a task
  program
    .command('execute <task>')
    .alias('e')
    .description('Execute a specific task')
    .option('-m, --mode <mode>', 'Operating mode (planning|standard|edit)', 'standard')
    .option('-v, --verbose', 'Verbose output', false)
    .action(async (task: string, options: any) => {
      devin.config.verbose = options.verbose;
      devin.setMode(options.mode as Mode);
      
      console.log(chalk.blue(`\nExecuting: ${task}\n`));
      const result = await devin.executeTask(task);
      
      console.log(chalk.bold('\n═══ Task Result ═══\n'));
      console.log(`Status: ${result.status === 'completed' ? chalk.green('✓') : chalk.red('✗')} ${result.status}`);
      
      if (result.subtasks) {
        console.log('\nSubtasks:');
        result.subtasks.forEach((subtask, i) => {
          const icon = subtask.status === 'completed' ? chalk.green('✓') : 
                       subtask.status === 'failed' ? chalk.red('✗') : chalk.yellow('○');
          console.log(`  ${icon} ${i + 1}. ${subtask.description}`);
        });
      }
      
      if (result.verificationResult) {
        console.log(`\nVerification: ${result.verificationResult.passed ? chalk.green('PASSED') : chalk.red('FAILED')}`);
      }
      
      console.log('');
    });

  // Create a file
  program
    .command('create <file> <content>')
    .alias('c')
    .description('Create a new file')
    .action(async (file: string, content: string, options: any) => {
      try {
        const change = await devin.createFile(file, content);
        console.log(chalk.green(`\n✓ Created file: ${file}`));
        if (change.diff) {
          console.log(chalk.gray('\nDiff:'));
          console.log(change.diff);
        }
      } catch (error: any) {
        console.log(chalk.red(`\n✗ Error: ${error.message}`));
        process.exit(1);
      }
    });

  // Modify a file
  program
    .command('modify <file> <content>')
    .alias('m')
    .description('Modify an existing file')
    .action(async (file: string, content: string, options: any) => {
      try {
        const change = await devin.modifyFile(file, content);
        console.log(chalk.green(`\n✓ Modified file: ${file}`));
        if (change.diff) {
          console.log(chalk.gray('\nDiff:'));
          console.log(change.diff);
        }
      } catch (error: any) {
        console.log(chalk.red(`\n✗ Error: ${error.message}`));
        process.exit(1);
      }
    });

  // Delete a file
  program
    .command('delete <file>')
    .alias('d')
    .description('Delete a file')
    .action(async (file: string, options: any) => {
      try {
        await devin.deleteFile(file);
        console.log(chalk.green(`\n✓ Deleted file: ${file}`));
      } catch (error: any) {
        console.log(chalk.red(`\n✗ Error: ${error.message}`));
        process.exit(1);
      }
    });

  // Read a file
  program
    .command('read <file>')
    .alias('r')
    .description('Read a file\'s content')
    .action(async (file: string, options: any) => {
      try {
        const content = await devin.readFile(file);
        console.log(chalk.cyan(`\n═══ ${file} ═══\n`));
        console.log(content);
        console.log('');
      } catch (error: any) {
        console.log(chalk.red(`\n✗ Error: ${error.message}`));
        process.exit(1);
      }
    });

  // Scan project
  program
    .command('scan')
    .alias('s')
    .description('Scan project files')
    .option('-p, --pattern <pattern>', 'File pattern to match', '**/*')
    .action(async (options: any) => {
      const files = await devin.scanProject([options.pattern]);
      console.log(chalk.cyan('\n═══ Project Files ═══\n'));
      files.forEach((file, i) => {
        console.log(`  ${i + 1}. ${file}`);
      });
      console.log(chalk.gray(`\nTotal: ${files.length} files\n`));
    });

  // Run tests
  program
    .command('test')
    .alias('t')
    .description('Run project tests')
    .action(async (options: any) => {
      console.log(chalk.blue('\nRunning tests...\n'));
      const result = await devin.runTests();
      
      if (result.success) {
        console.log(chalk.green('✓ Tests passed!\n'));
        if (result.output) {
          console.log(result.output);
        }
      } else {
        console.log(chalk.yellow('⚠ Tests not available or failed\n'));
        if (result.error) {
          console.log(chalk.gray(result.error));
        }
      }
    });

  // Verify changes
  program
    .command('verify')
    .description('Verify code changes')
    .action(async (options: any) => {
      const changes = devin.getHistory().flatMap(t => t.codeChanges || []);
      if (changes.length === 0) {
        console.log(chalk.yellow('\nNo code changes to verify\n'));
        return;
      }
      
      const result = await devin.verify(changes);
      console.log(chalk.bold('\n═══ Verification Results ═══\n'));
      console.log(`Overall: ${result.passed ? chalk.green('PASSED') : chalk.red('FAILED')}`);
      console.log(`Tests: ${result.testsPassed}/${result.testsRun}`);
      
      if (result.errors.length > 0) {
        console.log(chalk.red('\nErrors:'));
        result.errors.forEach(err => console.log(`  - ${err}`));
      }
      console.log('');
    });

  // Git operations
  program
    .command('init')
    .description('Initialize git repository')
    .action(async () => {
      await devin.initProject();
      console.log(chalk.green('\n✓ Git repository initialized\n'));
    });

  program
    .command('commit <message>')
    .description('Commit changes')
    .action(async (message: string) => {
      try {
        await devin.commitChanges(message);
        console.log(chalk.green(`\n✓ Committed: ${message}\n`));
      } catch (error: any) {
        console.log(chalk.red(`\n✗ Error: ${error.message}`));
        process.exit(1);
      }
    });

  // Status
  program
    .command('status')
    .description('Display agent status')
    .action(() => {
      devin.displayStatus();
    });

  // History
  program
    .command('history')
    .description('Show task history')
    .action(() => {
      const history = devin.getHistory();
      console.log(chalk.bold('\n═══ Task History ═══\n'));
      
      if (history.length === 0) {
        console.log(chalk.gray('No tasks executed yet\n'));
        return;
      }
      
      history.forEach((task, i) => {
        const icon = task.status === 'completed' ? chalk.green('✓') : 
                     task.status === 'failed' ? chalk.red('✗') : chalk.yellow('○');
        console.log(`${icon} ${i + 1}. ${task.description}`);
        console.log(chalk.gray(`   Status: ${task.status} | ID: ${task.id}`));
      });
      console.log('');
    });

  // Log
  program
    .command('log')
    .description('Show execution log')
    .action(() => {
      const log = devin.getLog();
      console.log(chalk.bold('\n═══ Execution Log ═══\n'));
      
      if (log.length === 0) {
        console.log(chalk.gray('No log entries\n'));
        return;
      }
      
      log.forEach(entry => {
        console.log(entry);
      });
      console.log('');
    });

  // Help
  program
    .command('help-commands')
    .description('Show all available commands')
    .action(() => {
      console.log(chalk.bold('\n═══ Available Commands ═══\n'));
      console.log('  interactive, i     Start interactive mode');
      console.log('  execute, e <task>  Execute a specific task');
      console.log('  create, c <file> <content>  Create a file');
      console.log('  modify, m <file> <content> Modify a file');
      console.log('  delete, d <file>  Delete a file');
      console.log('  read, r <file>    Read a file');
      console.log('  scan, s           Scan project files');
      console.log('  test, t           Run tests');
      console.log('  verify            Verify code changes');
      console.log('  init              Initialize git repo');
      console.log('  commit <msg>      Commit changes');
      console.log('  status            Show status');
      console.log('  history           Show task history');
      console.log('  log               Show execution log\n');
    });
}

// Main entry point
async function main(): Promise<void> {
  await initializeCLI();
  
  const devin = new DevinClone({
    projectPath: process.cwd(),
    verbose: false
  });
  
  setupCommands(devin);
  
  // Show help if no arguments
  if (process.argv.length === 2) {
    console.log(chalk.yellow('\nUse "devin interactive" for guided mode or specify a command.\n'));
    program.outputHelp();
    console.log('\nExamples:');
    console.log('  devin interactive          # Start interactive mode');
    console.log('  devin execute "build API"  # Execute a task');
    console.log('  devin scan                # List project files');
    console.log('  devin status              # Show agent status\n');
    return;
  }
  
  await program.parseAsync(process.argv);
}

// Export for programmatic use
export { DevinClone, Mode };

// Run if executed directly
if (require.main === module) {
  main().catch(console.error);
}
