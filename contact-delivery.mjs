export const CONTACT_ENDPOINT = 'https://formsubmit.co/ajax/SKTopTransBiznes@gmail.com';

// Only an explicit acknowledgement counts as acceptance. HTTP 200 alone does not.
export function classifyResponse(data) {
  if (!data || typeof data !== 'object') return 'error';
  if (/activat|confirm.*email|verify.*email/i.test(String(data.message || ''))) return 'activation';
  return data.success === true || data.success === 'true' ? 'accepted' : 'error';
}

export function validPhone(value) {
  return /^[+\d\s().-]+$/.test(value) && /^\d{7,15}$/.test(value.replace(/\D/g, ''));
}

export async function sendContact(payload, fetcher = fetch, timeout = 20000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  try {
    const response = await fetcher(CONTACT_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
      credentials: 'omit'
    });
    if (!response.ok) return response.status === 429 ? 'limited' : 'error';
    return classifyResponse(await response.json());
  } catch (error) {
    return error.name === 'AbortError' ? 'timeout' : 'network';
  } finally {
    clearTimeout(timer);
  }
}
