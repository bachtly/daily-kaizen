import { describe, expect, it } from 'vitest';
import { mapError, VALIDATION_KEYS } from './errors';

describe('mapError', () => {
  it('maps the next_change length check by its constraint name', () => {
    const msg = 'new row for relation "weekly_reviews" violates check constraint "weekly_reviews_next_change_len"';
    expect(mapError({ code: '23514', message: msg }, 400)).toBe('next_change_too_long');
  });
  it('maps each validation key from a check violation message', () => {
    for (const k of VALIDATION_KEYS) {
      const msg = `new row for relation "entries" violates check constraint "${k}"`;
      expect(mapError({ code: '23514', message: msg }, 400)).toBe(k);
    }
  });
  it('maps the plan check names and the plan_day_off exception', () => {
    const check = (name: string) => `new row for relation "plan_blocks" violates check constraint "${name}"`;
    expect(mapError({ code: '23514', message: check('plan_text_empty') }, 400)).toBe('plan_text_empty');
    expect(mapError({ code: '23514', message: check('plan_end_not_after_start') }, 400)).toBe('plan_end_not_after_start');
    expect(mapError({ code: 'P0001', message: 'plan_day_off' }, 400)).toBe('plan_day_off');
  });
  it('maps a raised message equal to the key', () => {
    expect(mapError({ code: 'P0001', message: 'category_not_active' }, 400)).toBe('category_not_active');
  });
  it('maps session loss', () => {
    expect(mapError({ code: 'PGRST301' }, 401)).toBe('session_lost');
    expect(mapError({ code: 'PGRST303' }, 400)).toBe('session_lost');
    expect(mapError({ message: 'JWT expired' }, 401)).toBe('session_lost');
  });
  it('maps 5xx and unrecognised 4xx to server', () => {
    expect(mapError({ message: 'boom' }, 503)).toBe('server');
    expect(mapError({ message: 'other' }, 400)).toBe('server');
    expect(mapError({ message: 'denied' }, 403)).toBe('server');
  });
  it('maps no response to unknown', () => {
    expect(mapError({ message: 'TypeError: Failed to fetch' }, 0)).toBe('unknown');
  });
});
