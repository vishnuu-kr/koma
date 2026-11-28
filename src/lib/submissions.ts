export interface SubmissionResult {
  delivered: boolean;
  mode: 'remote' | 'local';
}

async function postJson(endpoint: string | undefined, payload: Record<string, unknown>): Promise<SubmissionResult> {
  if (!endpoint || !endpoint.trim()) {
    return { delivered: true, mode: 'local' };
  }

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    });
    return { delivered: res.ok, mode: 'remote' };
  } catch {
    return { delivered: false, mode: 'remote' };
  }
}

export function submitReservationLead(payload: {
  email: string;
  platform: string;
  passCode: string;
  coverAssetId: string;
}): Promise<SubmissionResult> {
  return postJson(import.meta.env.VITE_WAITLIST_ENDPOINT, {
    type: 'reservation',
    ...payload,
  });
}

export function submitContactInquiry(payload: {
  ticketId: string;
  name: string;
  email: string;
  topic: string;
  message: string;
}): Promise<SubmissionResult> {
  return postJson(import.meta.env.VITE_CONTACT_ENDPOINT, {
    type: 'contact',
    ...payload,
  });
}
