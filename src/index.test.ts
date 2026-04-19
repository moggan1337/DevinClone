/**
 * Basic tests for DevinClone
 */

import { DevinClone, Mode } from './index';
import * as fs from 'fs-extra';
import * as path from 'path';

describe('DevinClone', () => {
  const testDir = path.join(__dirname, '../test-project');
  
  beforeAll(async () => {
    await fs.ensureDir(testDir);
  });
  
  afterAll(async () => {
    await fs.remove(testDir);
  });
  
  beforeEach(() => {
    // Clean up test files before each test
  });

  describe('Configuration', () => {
    it('should create instance with default config', () => {
      const devin = new DevinClone();
      expect(devin).toBeDefined();
    });

    it('should create instance with custom config', () => {
      const devin = new DevinClone({
        mode: Mode.PLANNING,
        projectPath: testDir,
        maxIterations: 10,
        verbose: true
      });
      expect(devin).toBeDefined();
    });

    it('should set mode correctly', () => {
      const devin = new DevinClone();
      devin.setMode(Mode.PLANNING);
      devin.setMode(Mode.STANDARD);
      devin.setMode(Mode.EDIT);
      expect(devin).toBeDefined();
    });
  });

  describe('Task Management', () => {
    it('should start a task', async () => {
      const devin = new DevinClone({ projectPath: testDir });
      const task = await devin.startTask('Test task');
      
      expect(task).toBeDefined();
      expect(task.id).toBeDefined();
      expect(task.description).toBe('Test task');
      expect(task.status).toBe('in_progress');
    });

    it('should decompose a task into subtasks', async () => {
      const devin = new DevinClone({ projectPath: testDir });
      const task = await devin.startTask('Create a REST API');
      const subtasks = await devin.decomposeTask(task);
      
      expect(subtasks.length).toBeGreaterThan(0);
      expect(task.subtasks).toBeDefined();
      expect(task.subtasks?.length).toBe(subtasks.length);
    });

    it('should execute a task', async () => {
      const devin = new DevinClone({ projectPath: testDir, verbose: true });
      const task = await devin.executeTask('Analyze project structure');
      
      expect(task).toBeDefined();
      expect(task.status).toBeDefined();
    });

    it('should return task history', async () => {
      const devin = new DevinClone({ projectPath: testDir });
      await devin.executeTask('Task 1');
      await devin.executeTask('Task 2');
      
      const history = devin.getHistory();
      expect(history.length).toBe(2);
    });
  });

  describe('File Operations', () => {
    it('should create a file', async () => {
      const devin = new DevinClone({ projectPath: testDir });
      const change = await devin.createFile('test.txt', 'Hello, DevinClone!');
      
      expect(change.file).toBe('test.txt');
      expect(change.type).toBe('create');
      expect(change.newContent).toBe('Hello, DevinClone!');
      
      // Verify file exists
      const exists = await fs.pathExists(path.join(testDir, 'test.txt'));
      expect(exists).toBe(true);
    });

    it('should modify an existing file', async () => {
      const devin = new DevinClone({ projectPath: testDir });
      
      // Create file first
      await devin.createFile('modify-test.txt', 'Original content');
      
      // Modify it
      const change = await devin.modifyFile('modify-test.txt', 'Updated content');
      
      expect(change.type).toBe('modify');
      expect(change.oldContent).toBe('Original content');
      expect(change.newContent).toBe('Updated content');
    });

    it('should delete a file', async () => {
      const devin = new DevinClone({ projectPath: testDir });
      
      // Create file first
      await devin.createFile('delete-test.txt', 'To be deleted');
      
      // Delete it
      const change = await devin.deleteFile('delete-test.txt');
      
      expect(change.type).toBe('delete');
      
      // Verify file doesn't exist
      const exists = await fs.pathExists(path.join(testDir, 'delete-test.txt'));
      expect(exists).toBe(false);
    });

    it('should read file content', async () => {
      const devin = new DevinClone({ projectPath: testDir });
      await devin.createFile('read-test.txt', 'Content to read');
      
      const content = await devin.readFile('read-test.txt');
      expect(content).toBe('Content to read');
    });
  });

  describe('Project Scanning', () => {
    it('should scan project files', async () => {
      const devin = new DevinClone({ projectPath: testDir });
      
      // Create some test files
      await devin.createFile('file1.txt', 'content');
      await devin.createFile('file2.txt', 'content');
      
      const files = await devin.scanProject(['**/*.txt']);
      expect(files.length).toBeGreaterThanOrEqual(2);
    });
  });

  describe('Verification', () => {
    it('should verify code changes', async () => {
      const devin = new DevinClone({ projectPath: testDir });
      
      const changes = [
        await devin.createFile('verify-test.ts', 'export const x = 1;')
      ];
      
      const result = await devin.verify(changes);
      expect(result).toBeDefined();
      expect(typeof result.passed).toBe('boolean');
    });

    it('should run tests (if configured)', async () => {
      const devin = new DevinClone({ projectPath: testDir });
      const result = await devin.runTests();
      
      expect(result).toBeDefined();
      expect(typeof result.success).toBe('boolean');
    });
  });

  describe('Self-Correction', () => {
    it('should attempt self-correction on error', async () => {
      const devin = new DevinClone({ projectPath: testDir });
      const task = await devin.startTask('Test task');
      
      const corrected = await devin.selfCorrect(task, 'syntax error');
      expect(corrected).toBe(true);
    });
  });

  describe('Status', () => {
    it('should display status without errors', () => {
      const devin = new DevinClone({ projectPath: testDir });
      
      // Should not throw
      expect(() => devin.displayStatus()).not.toThrow();
    });

    it('should get execution log', async () => {
      const devin = new DevinClone({ projectPath: testDir, verbose: true });
      await devin.executeTask('Log test');
      
      const log = devin.getLog();
      expect(log.length).toBeGreaterThan(0);
    });
  });
});
