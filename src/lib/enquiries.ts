/**
 * Saves a copy of an enquiry for the inbox in /admin. The email remains the main delivery, so
 * this never throws and never holds the form up.
 */
export async function saveEnquiry(
  source: string,
  fields: Record<string, string>,
  id: string = crypto.randomUUID?.() ?? String(Date.now())
): Promise<void> {
  try {
    await fetch('/api/enquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, source, fields }),
      keepalive: true,
    });
  } catch {
    // The email still goes out.
  }
}
