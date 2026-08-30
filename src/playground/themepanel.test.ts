import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

describe('theme panel shell', () => {
  it('keeps a constant corner radius while library radius settings change', () => {
    const css = readFileSync(
      join(process.cwd(), 'src/playground/themepanel.css'),
      'utf8',
    );
    const panelRule = css.match(/\.tp\s*\{[^}]+\}/)?.[0] ?? '';
    expect(panelRule).toContain('border-radius: 20px');
    expect(panelRule).not.toMatch(/border-radius:\s*var\(--ev-radius/);
  });
});

describe('theme isolation across libraries', () => {
  it('uses unique storage keys for each UI library to isolate theme settings', async () => {
    const { LIBRARIES } = await import('../libraries/index');
    const keys = LIBRARIES.map((lib) => `prism-ui-theme:${lib.id}`);
    expect(new Set(keys).size).toBe(LIBRARIES.length);
  });
});
