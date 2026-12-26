import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const app = (path) => new URL('../app/' + path, import.meta.url);
test('root layout uses local font assets and preserves both CSS variables', () => {
  const layout = readFileSync(app('layout.js'), 'utf8');
  assert.ok(layout.includes('next/font/local'));
  assert.ok(!layout.includes('next/font/google'));
  for (const [name, variable] of [['SpaceGrotesk', '--font-display'], ['PlusJakartaSans', '--font-body']]) {
    assert.ok(layout.includes('./fonts/' + name + '.ttf'));
    assert.ok(layout.includes(variable));
    assert.equal(readFileSync(app('fonts/' + name + '.ttf')).readUInt32BE(0), 0x00010000);
    assert.ok(readFileSync(app('fonts/' + name + '-OFL.txt'), 'utf8').includes('SIL OPEN FONT LICENSE Version 1.1'));
  }
});
