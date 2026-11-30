import { z } from "zod";

export type AuthConfig = {
  clientId: string;
  keycloakBaseUrl: string | (() => string | null);
  keycloakRealm: string;
  disablePkce?: boolean;
};

export type KeycloakToken = {
  scope?: string;
  tokenType: string;
  accessToken: string;
  expiresIn?: number;
  refreshToken?: string;
  refreshExpiresIn?: number;
};

export const KeycloakTokenResponseSchema = z.object({
  scope: z.string().optional(),
  token_type: z.literal("Bearer"),
  access_token: z.jwt(),
  expires_in: z.number().optional(),
  refresh_token: z.jwt().optional(),
  refresh_expires_in: z.number().optional(),
});
export type KeycloakTokenResponse = z.infer<typeof KeycloakTokenResponseSchema>;

export type TokenState =
  | "valid" // usable as-is
  | "stale" // unexpired, but should be refreshed before use
  | "expired" // must be refreshed or re-issued before use
  | "invalid"; // malformed or missing an exp claim

/**
 * Identity provider related types
 */
export interface IdentityProvider {
  brokerId: string;
  authenticate(request: IdPAuthParams): Promise<KeycloakToken>;
  /**
   * Return a new token when the cached one is no longer valid: expiring, expired or without a
   * readable expiry. When it is missing, throws or returns no access token, AuthSDK authenticates
   * again and drops the error, so report failures inside refresh. A token that refreshAndRetryWhen
   * rejects is not refreshed: AuthSDK authenticates again.
   */
  refresh?(request: IdPRefreshParams): Promise<KeycloakToken>;
}

export type IdPAuthParams = {
  challenge: unknown;
  clientId: string;
  redirectUri: string;
  codeVerifier?: string;
};

export type IdPRefreshParams = {
  token: KeycloakToken;
  /** AuthSDK's client, which the new token is for */
  clientId: string;
};

/**
 * Keycloak Service
 */
export interface KeycloakService {
  baseUrl: string;
  realmBaseUrl: string;
  getChallenge(request: ChallengeRequest): Promise<unknown>;
}

export type ChallengeRequest = {
  responseType: "code";
  clientId: string;
  scope: "openid";
  redirectUri: string;
  codeChallenge?: string;
  codeChallengeMethod?: "S256";
};

/**
 * Utils
 */

export type FetchFn = (input: string | URL | Request, init?: RequestInit) => Promise<Response>;
