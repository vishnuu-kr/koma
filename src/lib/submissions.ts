export interface SubmissionResult {
  delivered: boolean;
  mode: 'remote' | 'local';
}

async function postJson(
  endpoint: string | undefined,
  payload: Record<string, unknown>,
): Promise<SubmissionResult> {
  if (!endpoint || !endpoint.trim()) {
    return { delivered: true, mode: 'local' };
  }

  const isAppsScript = endpoint.includes('script.google.com');

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      mode: isAppsScript ? 'no-cors' : 'cors',
      headers: {
        // text/plain avoids CORS preflight OPTIONS requests that Google Apps Script rejects,
        // while still delivering the raw JSON string to e.postData.contents.
        'Content-Type': isAppsScript ? 'text/plain;charset=utf-8' : 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    return {
      delivered: res.ok || res.type === 'opaque',
      mode: 'remote',
    };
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
