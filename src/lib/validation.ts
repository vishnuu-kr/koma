export type PlatformEdition = 'desktop-mobile' | 'desktop-only';

export interface ReservationRecord {
  email: string;
  platform: PlatformEdition;
  passCode: string;
  reservedAt: string;
  coverAssetId: string;
  journeyNote: string;
}

export interface ContactInput {
  name: string;
  email: string;
  topic: string;
  message: string;
}

export interface ContactValidationErrors {
  name?: string;
  email?: string;
  topic?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateEmail(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) {
    return 'Please enter your email address.';
  }
  if (!EMAIL_PATTERN.test(trimmed)) {
    return 'Enter a valid email address (for example, alex@studio.co).';
  }
  return null;
}

export function generatePassCode(email: string): string {
  const normalized = email.trim().toLowerCase();
  let hash = 418;
  for (let i = 0; i < normalized.length; i += 1) {
    hash = (hash * 31 + normalized.charCodeAt(i)) % 9000;
  }
  const suffix = String(1000 + hash).slice(-4);
  return `#KM-${suffix}`;
}

export function generateSupportTicketId(email: string, topic: string): string {
  const seed = `${email.trim().toLowerCase()}::${topic.trim().toLowerCase()}`;
  let hash = 71;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 37 + seed.charCodeAt(i)) % 9000;
  }
  return `SUP-${String(1000 + hash).slice(-4)}`;
}

export function validateContactForm(input: ContactInput): ContactValidationErrors {
  const errors: ContactValidationErrors = {};

  if (input.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  const emailError = validateEmail(input.email);
  if (emailError) {
    errors.email = emailError;
  }

  if (!input.topic.trim()) {
    errors.topic = 'Please select a topic so we can route your note.';
  }

  if (input.message.trim().length < 12) {
    errors.message = 'Please share a bit more detail (at least 12 characters).';
  }

  return errors;
}

export function hasValidationErrors(errors: ContactValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}
