import { describe, expect, it } from 'vitest';
import { isOwnerAccount, isOwnerEmail } from '@/lib/owner-access';

describe('Owner-only admin access', () => {
 it('allows the existing owner account and specified email', () => {
  expect(isOwnerAccount({ id: '55379bcb-c197-431b-b537-9409d8655279', email: 'Iqbalbachmid6@gmail.com' })).toBe(true);
 });
 it('rejects another account even with the owner email', () => {
  expect(isOwnerAccount({ id: '00000000-0000-4000-8000-000000000001', email: 'iqbalbachmid6@gmail.com' })).toBe(false);
 });
 it('rejects a different email even with the owner account ID', () => {
  expect(isOwnerAccount({ id: '55379bcb-c197-431b-b537-9409d8655279', email: 'other@example.com' })).toBe(false);
 });
 it('rejects visitors without an authenticated account', () => {
  expect(isOwnerAccount(null)).toBe(false);
 });
 it('rejects other emails at the sign-in form', () => {
  expect(isOwnerEmail('other@example.com')).toBe(false);
 });
});