export const browserDemo = document.querySelector('meta[name="tosan-runtime"]')?.content === 'browser';

export async function request(path, body) {
  if (browserDemo) {
    const { handle } = await import('./demo.js');
    return handle(path, body);
  }
  const response = await fetch('./api/' + path, body ? {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  } : { cache: 'no-store' });
  return { status: response.status, data: await response.json() };
}

export function inviteUrl(code) {
  const url = new URL('./', document.baseURI);
  if (browserDemo) url.searchParams.set('demo', code);
  url.hash = 'splash?ref=' + encodeURIComponent(code);
  return url.href;
}
