import { describe, it, expect } from 'vitest';
import { isChromeless } from './ChromeGate';

describe('isChromeless', () => {
  it('is true for exactly /blog', () => {
    expect(isChromeless('/blog')).toBe(true);
  });

  it('is false everywhere else, the note pages included', () => {
    for (const path of ['/', '/blog/anything', '/blog/', null]) expect(isChromeless(path)).toBe(false);
  });
});
