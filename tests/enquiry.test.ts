import { describe, expect, it } from 'vitest';
import { normalisePhone, validateEnquiry } from '../src/lib/enquiry';

describe('normalisePhone', () => {
  it.each([
    ['9876543210', '9876543210'],
    ['98765 43210', '9876543210'],
    ['+91 98765 43210', '9876543210'],
    ['+919876543210', '9876543210'],
    ['09876543210', '9876543210'],
    ['919876543210', '9876543210'],
  ])('accepts %s', (raw, expected) => {
    expect(normalisePhone(raw)).toBe(expected);
  });

  it.each(['', '12345', '1234567890', '98765432101234', 'call me'])('rejects %s', (raw) => {
    expect(normalisePhone(raw)).toBeNull();
  });
});

describe('validateEnquiry', () => {
  const valid = { parentName: 'A Parent', phone: '9876543210', childClass: 'PP1', message: '' };

  it('passes a complete enquiry', () => {
    expect(validateEnquiry(valid)).toEqual({});
  });

  it('flags each missing required field', () => {
    const errors = validateEnquiry({ parentName: ' ', phone: '1', childClass: '', message: '' });
    expect(Object.keys(errors).sort()).toEqual(['childClass', 'parentName', 'phone']);
  });

  it('caps the message length', () => {
    expect(validateEnquiry({ ...valid, message: 'x'.repeat(501) }).message).toBeDefined();
  });
});
