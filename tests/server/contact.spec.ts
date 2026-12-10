import { describe, expect, it } from 'vitest';
import { sendContact } from '../../src/server/contact';

describe('contact endpoint validation', () => {
  it('rejects malformed input before delivery', async () => {
    const result = await sendContact(
      { name: '<script>', email: 'invalid', message: 'short' },
      'test-invalid',
    );
    expect(result.status).toBe(400);
  });
  it('does not pretend to deliver without credentials', async () => {
    const result = await sendContact(
      {
        name: 'Client',
        email: 'client@example.com',
        message: 'Please contact me about a project.',
      },
      'test-config',
    );
    expect(result.status).toBe(503);
  });
  it('limits repeated requests by client', async () => {
    for (let i = 0; i < 5; i++) await sendContact({}, 'test-limit');
    const result = await sendContact({}, 'test-limit');
    expect(result.status).toBe(429);
  });
});
