import { describe, it, expect } from 'vitest';
import { sanitizeHtml } from './sanitize.js';

describe('sanitizeHtml', () => {
  it('strips script tags', () => {
    const clean = sanitizeHtml('<p>ok</p><script>alert(1)</script>');
    expect(clean).not.toMatch(/script/i);
    expect(clean).toContain('ok');
  });
});
