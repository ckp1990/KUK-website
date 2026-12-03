import { test, mock, beforeEach } from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import { clearPostCache, getPostBySlug, getPostSlugs, markdownToHtml } from './blog.ts';

test('markdownToHtml', async (t) => {
  await t.test('converts markdown to html', async () => {
    const markdown = '# Hello World';
    const result = await markdownToHtml(markdown);
    // In a real environment, this uses remark-rehype, rehype-sanitize, and rehype-stringify.
    // Our test expects standard HTML output for headers.
    assert.strictEqual(result, '<h1>Hello World</h1>');
  });

  await t.test('handles empty string', async () => {
    const result = await markdownToHtml('');
    assert.strictEqual(result, '');
  });
});

test('getPostBySlug', async (t) => {
  beforeEach(() => {
    clearPostCache();
  });

  await t.test('returns empty object if file does not exist', () => {
    // Mock fs.existsSync to return false
    const existsSyncMock = mock.method(fs, 'existsSync', () => false);

    const result = getPostBySlug('non-existent');
    assert.deepStrictEqual(result, {});

    existsSyncMock.mock.restore();
  });

  await t.test('returns post data if file exists', () => {
    // Mock fs.existsSync to return true
    const existsSyncMock = mock.method(fs, 'existsSync', () => true);
    // Mock fs.readFileSync to return dummy content
    const readFileSyncMock = mock.method(fs, 'readFileSync', () => {
      return '---\ntitle: "Test Post"\ndate: "2023-01-01"\n---\nContent here';
    });

    const result = getPostBySlug('test-post', ['title', 'slug', 'content']);

    assert.strictEqual(result.title, 'Test Post');
    assert.strictEqual(result.slug, 'test-post');
    assert.strictEqual(result.content, 'Content here');

    existsSyncMock.mock.restore();
    readFileSyncMock.mock.restore();
  });

  await t.test('filters fields correctly', () => {
    const existsSyncMock = mock.method(fs, 'existsSync', () => true);
    const readFileSyncMock = mock.method(fs, 'readFileSync', () => {
      return '---\ntitle: "Test Post"\ndate: "2023-01-01"\nauthor: "Jules"\n---\nContent here';
    });

    const result = getPostBySlug('test-post', ['title', 'author']);

    assert.strictEqual(result.title, 'Test Post');
    assert.strictEqual(result.author, 'Jules');
    assert.strictEqual(result.slug, undefined);
    assert.strictEqual(result.content, undefined);

    existsSyncMock.mock.restore();
    readFileSyncMock.mock.restore();
  });
});

test('getPostSlugs', async (t) => {
  await t.test('returns empty array if directory does not exist', () => {
    const existsSyncMock = mock.method(fs, 'existsSync', () => false);

    const result = getPostSlugs();
    assert.deepStrictEqual(result, []);

    existsSyncMock.mock.restore();
  });

  await t.test('returns list of markdown files only if directory exists', () => {
    const existsSyncMock = mock.method(fs, 'existsSync', () => true);
    const readdirSyncMock = mock.method(fs, 'readdirSync', () => ['post1.md', '.DS_Store', 'notes.txt', 'post2.md']);

    const result = getPostSlugs();
    assert.deepStrictEqual(result, ['post1.md', 'post2.md']);

    existsSyncMock.mock.restore();
    readdirSyncMock.mock.restore();
  });

  await t.test('returns empty array and logs error if fs.readdirSync throws', () => {
    const existsSyncMock = mock.method(fs, 'existsSync', () => true);
    const readdirSyncMock = mock.method(fs, 'readdirSync', () => {
        throw new Error('Permission denied');
    });

    // Mock console.error to suppress output and verify it was called
    const consoleErrorMock = mock.method(console, 'error', () => {});

    const result = getPostSlugs();
    assert.deepStrictEqual(result, []);

    assert.strictEqual(consoleErrorMock.mock.calls.length, 1);
    const [ call ] = consoleErrorMock.mock.calls;
    assert.strictEqual(call.arguments[0], 'Error reading post slugs:');

    // Check error message using a safer approach than direct object comparison
    // because Error objects can be tricky to compare directly in some environments
    const errorArg = call.arguments[1] as Error;
    assert.strictEqual(errorArg.message, 'Permission denied');

    existsSyncMock.mock.restore();
    readdirSyncMock.mock.restore();
    consoleErrorMock.mock.restore();
  });
});
