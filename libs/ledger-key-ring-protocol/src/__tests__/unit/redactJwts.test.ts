import { redactJwts } from "../../../tests/test-helpers/redactJwts";
import { RecordedTransaction } from "../../../tests/test-helpers/types";

// built at runtime: only the shape of a JWT matters, and no token is committed
const jwt = (name: string) => `eyJ${name}.eyJ${name}.${name}`;

function transaction(
  request: Partial<RecordedTransaction["request"]>,
  response: Partial<RecordedTransaction["response"]> = {},
): RecordedTransaction {
  return {
    request: { url: "https://backend/v1/x", method: "GET", headers: {}, ...request },
    response: { status: 200, headers: {}, ...response },
  };
}

describe("redactJwts", () => {
  it("replaces a token in the response body and in the request headers, with the same number", () => {
    const [authenticate, refresh] = redactJwts([
      transaction({}, { body: JSON.stringify({ access_token: jwt("one"), permissions: {} }) }),
      transaction({ headers: { authorization: `Bearer ${jwt("one")}` } }),
    ]);

    expect(authenticate.response.body).toBe('{"access_token":"redacted-jwt-1","permissions":{}}');
    expect(refresh.request.headers).toEqual({ authorization: "Bearer redacted-jwt-1" });
  });

  it("numbers the distinct tokens in the order they appear, a request before its response", () => {
    const [first, second] = redactJwts([
      transaction(
        { headers: { authorization: `Bearer ${jwt("old")}` } },
        { body: JSON.stringify({ access_token: jwt("new") }) },
      ),
      transaction(
        { headers: { authorization: `Bearer ${jwt("new")}` } },
        { body: JSON.stringify({ access_token: jwt("other") }) },
      ),
    ]);

    expect(first.request.headers.authorization).toBe("Bearer redacted-jwt-1");
    expect(first.response.body).toBe('{"access_token":"redacted-jwt-2"}');
    expect(second.request.headers.authorization).toBe("Bearer redacted-jwt-2");
    expect(second.response.body).toBe('{"access_token":"redacted-jwt-3"}');
  });

  it("finds a token wherever it is: url, request body, response headers", () => {
    const [recorded] = redactJwts([
      transaction(
        { url: `https://backend/v1/x?token=${jwt("url")}`, method: "POST", body: jwt("body") },
        { headers: { "set-cookie": `session=${jwt("cookie")}; Path=/` } },
      ),
    ]);

    expect(recorded.request.url).toBe("https://backend/v1/x?token=redacted-jwt-1");
    expect(recorded.request.body).toBe("redacted-jwt-2");
    expect(recorded.response.headers["set-cookie"]).toBe("session=redacted-jwt-3; Path=/");
  });

  it("replaces every token of a value, and a repeated one with the same number", () => {
    const [recorded] = redactJwts([
      transaction(
        {},
        { headers: { "set-cookie": `a=${jwt("one")}; b=${jwt("two")}; c=${jwt("one")}` } },
      ),
    ]);

    expect(recorded.response.headers["set-cookie"]).toBe(
      "a=redacted-jwt-1; b=redacted-jwt-2; c=redacted-jwt-1",
    );
  });

  it("leaves everything else as it is, and does not add a missing body", () => {
    const original = transaction(
      { headers: { accept: "application/json" } },
      { status: 404, body: '{"message":"not found"}' },
    );

    const [recorded] = redactJwts([original]);

    expect(recorded).toEqual(original);
    expect(recorded.request).not.toHaveProperty("body");
  });

  it("does not change the transactions it is given", () => {
    const original = transaction({ headers: { authorization: `Bearer ${jwt("one")}` } });

    redactJwts([original]);

    expect(original.request.headers.authorization).toBe(`Bearer ${jwt("one")}`);
  });

  it("gives the same result on data that is already redacted", () => {
    const once = redactJwts([transaction({ headers: { authorization: `Bearer ${jwt("one")}` } })]);

    expect(redactJwts(once)).toEqual(once);
  });
});
