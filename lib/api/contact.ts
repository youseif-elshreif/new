function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export interface SendContactMessageInput {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
}

/**
 * Sends a contact message.
 * TODO: The .NET backend does not expose a POST /contact endpoint yet. Once
 * confirmed, replace the mock with a real call through apiClient, e.g.:
 *
 *   await apiClient.post("/contact", input);
 *
 * Until then this returns successfully so the flow stays testable.
 */
export async function sendContactMessage(
  input: SendContactMessageInput,
): Promise<void> {
  void input;
  await delay(600);
}