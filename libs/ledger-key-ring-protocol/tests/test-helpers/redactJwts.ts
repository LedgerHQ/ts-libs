import { RecordedTransaction } from "./types";

const JWT_PATTERN = /eyJ[\w-]+\.[\w-]+\.[\w-]+/g;

// tokens are matched by their shape, wherever they are, so a place nobody thought of is covered too
export function redactJwts(transactions: RecordedTransaction[]): RecordedTransaction[] {
  const placeholders = new Map<string, string>();
  const redact = (value: string) =>
    value.replace(JWT_PATTERN, token => {
      let placeholder = placeholders.get(token);
      if (placeholder === undefined) {
        placeholder = `redacted-jwt-${placeholders.size + 1}`;
        placeholders.set(token, placeholder);
      }
      return placeholder;
    });
  const redactHeaders = (headers: Record<string, string>) =>
    Object.fromEntries(Object.entries(headers).map(([key, value]) => [key, redact(value)]));

  return transactions.map(({ request, response }) => {
    const redactedRequest = {
      ...request,
      url: redact(request.url),
      headers: redactHeaders(request.headers),
      ...(request.body !== undefined && { body: redact(request.body) }),
    };
    const redactedResponse = {
      ...response,
      headers: redactHeaders(response.headers),
      ...(response.body !== undefined && { body: redact(response.body) }),
    };
    return { request: redactedRequest, response: redactedResponse };
  });
}
