// Test helpers for code that calls fetch. Only imported by tests.

/** Replaces fetch with a Jest spy; each test sets the responses it needs. */
export function mockFetch(): jest.SpiedFunction<typeof fetch> {
  return jest.spyOn(globalThis, 'fetch');
}

export function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status });
}
