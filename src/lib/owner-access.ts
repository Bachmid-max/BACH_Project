// These are public identifiers, not credentials. Auth validates the password;
// the database independently checks this account, confirmed email, and role.
const ownerId = '55379bcb-c197-431b-b537-9409d8655279';
const ownerEmail = 'iqbalbachmid6@gmail.com';

export function isOwnerEmail(email: string | null | undefined): boolean {
 return email?.trim().toLowerCase() === ownerEmail;
}

export function isOwnerAccount(user: { id: string; email?: string | null } | null | undefined): boolean {
 return user?.id === ownerId && isOwnerEmail(user.email);
}