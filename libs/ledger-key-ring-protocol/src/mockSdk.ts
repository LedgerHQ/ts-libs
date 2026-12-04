import {
  GetOrCreateTrustchainCallbacks,
  JWT,
  MemberCredentials,
  SignedStreamClose,
  Trustchain,
  TrustchainDeviceCallbacks,
  TrustchainLifecycle,
  TrustchainMember,
  TrustchainResult,
  TrustchainResultType,
  TrustchainSDK,
  TrustchainSDKContext,
  TrustchainStream,
} from "./types";
import { Permissions } from "@ledgerhq/hw-ledger-key-ring-protocol";
import { TrustchainEjected } from "./errors";
import getApi from "./api";
import { assertPermissions, samePermissions } from "./permissions";

const mockedLiveCredentialsPrivateKey = "mock-private-key";
const ROOT_ID = "mock-root-id";

function assertTrustchain(trustchain: Trustchain) {
  if (!trustchain.rootId.startsWith(ROOT_ID)) {
    throw new Error("in mock context, trustchain must be the mocked trustchain");
  }
}

function assertLiveCredentials(memberCredentials: MemberCredentials) {
  if (!memberCredentials.privatekey.startsWith(mockedLiveCredentialsPrivateKey)) {
    throw new Error("in mock context, memberCredentials must be the mocked memberCredentials");
  }
}

const mockedLiveJWT = {
  accessToken: "mock-live-jwt",
  permissions: {},
};

/**
 * The mock models the backend as a tree of applications under a single root.
 * Each application has its own derivation index (bumped on key rotation or reopen),
 * its own members and an open/closed state, so a close on one application leaves the
 * others (and the root) untouched.
 */
type MockAppState = {
  index: number;
  closed: boolean;
  members: TrustchainMember[];
};
type MockRoot = {
  apps: Map<number, MockAppState>;
};

// global states in memory
const roots = new Map<string, MockRoot>();

// walletSyncEncryptionKey is contractually a hex string (the real SDK feeds it to crypto.from_hex),
// so the mock must return valid 64-char hex, distinct per application index (rotation/reopen).
function keyForIndex(index: number): string {
  return (index + 1).toString(16).padStart(64, "0");
}

function buildTrustchain(rootId: string, applicationId: number, app: MockAppState): Trustchain {
  return {
    rootId,
    walletSyncEncryptionKey: keyForIndex(app.index),
    applicationPath: `m/0'/${applicationId}'/${app.index}'`,
  };
}

/**
 * to mock the encryption/decryption, we just xor the data with 0xff
 */
const applyXor = (a: Uint8Array) => {
  const b = new Uint8Array(a.length);
  for (let i = 0; i < a.length; i++) {
    b[i] = a[i] ^ 0xff;
  }
  return b;
};

export class MockSDK implements TrustchainSDK {
  private context: TrustchainSDKContext;
  private lifecyle?: TrustchainLifecycle;
  private api: ReturnType<typeof getApi>;

  constructor(context: TrustchainSDKContext, lifecyle?: TrustchainLifecycle) {
    this.context = context;
    this.lifecyle = lifecyle;
    this.api = getApi(context.apiBaseUrl);
  }

  private deviceJwtAcquired = false;

  private _id = 1;
  initMemberCredentials(): Promise<MemberCredentials> {
    const id = this._id++;
    return Promise.resolve({
      privatekey: "mock-private-key-" + this.context.name + "-" + id,
      pubkey: "mock-pub-key-" + this.context.name + "-" + id,
    });
  }

  withAuth<T>(
    trustchain: Trustchain,
    memberCredentials: MemberCredentials,
    job: (jwt: JWT) => Promise<T>,
  ): Promise<T> {
    assertTrustchain(trustchain);
    assertLiveCredentials(memberCredentials);
    return job(mockedLiveJWT);
  }

  async getOrCreateTrustchain(
    deviceId: string,
    memberCredentials: MemberCredentials,
    callbacks?: GetOrCreateTrustchainCallbacks,
  ): Promise<TrustchainResult> {
    if (callbacks?.softwareMemberPermissions !== undefined) {
      assertPermissions(callbacks.softwareMemberPermissions);
    }
    this.invalidateJwt();
    assertLiveCredentials(memberCredentials);
    const applicationId = this.context.applicationId;

    let type = roots.has(ROOT_ID) ? TrustchainResultType.restored : TrustchainResultType.created;
    const root = roots.get(ROOT_ID) ?? { apps: new Map<number, MockAppState>() };
    roots.set(ROOT_ID, root);

    let app = root.apps.get(applicationId);
    if (!app) {
      app = { index: 0, closed: false, members: [] };
      root.apps.set(applicationId, app);
    } else if (app.closed) {
      // the application was deactivated (stream closed): reopen it on the next index
      app = { index: app.index + 1, closed: false, members: [] };
      root.apps.set(applicationId, app);
    }

    if (!this.deviceJwtAcquired) {
      callbacks?.onStartRequestUserInteraction?.();
      this.deviceJwtAcquired = true; // simulate device auth interaction
      callbacks?.onEndRequestUserInteraction?.();
    }

    // add itself if not yet here
    if (!app.members.some(m => m.id === memberCredentials.pubkey)) {
      if (type === TrustchainResultType.restored) type = TrustchainResultType.updated;
      callbacks?.onStartRequestUserInteraction?.();
      // simulate device add interaction
      callbacks?.onEndRequestUserInteraction?.();
      app.members.push({
        id: memberCredentials.pubkey,
        name: this.context.name,
        permissions: (callbacks?.softwareMemberPermissions ?? Permissions.OWNER) >>> 0,
      });
    }
    return { type, trustchain: buildTrustchain(ROOT_ID, applicationId, app) };
  }

  async refreshAuth(jwt: JWT): Promise<JWT> {
    return jwt;
  }

  /**
   * Resolve the current application of an active member, or throw TrustchainEjected when the member
   * is no longer part of the application (removed, application closed, or trustchain gone).
   */
  private getActiveContext(
    trustchain: Trustchain,
    memberCredentials: MemberCredentials,
    isCaller: (id: string) => boolean = id => id === memberCredentials.pubkey,
  ): { root: MockRoot; app: MockAppState } {
    assertTrustchain(trustchain);
    assertLiveCredentials(memberCredentials);
    const root = roots.get(trustchain.rootId);
    const app = root?.apps.get(this.context.applicationId);
    if (!root || !app || app.closed || !app.members.some(m => isCaller(m.id))) {
      throw new TrustchainEjected();
    }
    return { root, app };
  }

  async restoreTrustchain(
    trustchain: Trustchain,
    memberCredentials: MemberCredentials,
  ): Promise<Trustchain> {
    const { app } = this.getActiveContext(trustchain, memberCredentials);
    return buildTrustchain(trustchain.rootId, this.context.applicationId, app);
  }

  async getMembers(
    trustchain: Trustchain,
    memberCredentials: MemberCredentials,
  ): Promise<TrustchainMember[]> {
    assertTrustchain(trustchain);
    assertLiveCredentials(memberCredentials);
    // a closed application still exposes its members (matching the real SDK); only a removed member is ejected
    const app = roots.get(trustchain.rootId)?.apps.get(this.context.applicationId);
    if (!app?.members.some(m => m.id === memberCredentials.pubkey)) {
      throw new TrustchainEjected();
    }
    return [...app.members];
  }

  async removeMember(
    deviceId: string,
    trustchain: Trustchain,
    memberCredentials: MemberCredentials,
    member: TrustchainMember,
    callbacks?: TrustchainDeviceCallbacks,
  ): Promise<Trustchain> {
    this.invalidateJwt();
    const isCaller = (id: string) => id.toLowerCase() === memberCredentials.pubkey.toLowerCase();
    const { app } = this.getActiveContext(trustchain, memberCredentials, isCaller);
    const applicationId = this.context.applicationId;
    const sameId = (id: string) => id.toLowerCase() === member.id.toLowerCase();
    if (sameId(memberCredentials.pubkey)) {
      throw new Error("cannot remove self");
    }
    const afterRotation = await this.lifecyle?.onTrustchainRotation(
      this,
      trustchain,
      memberCredentials,
    );
    const me = app.members.find(m => isCaller(m.id));
    if (!me || !samePermissions(me.permissions, Permissions.OWNER)) {
      throw new Error("removeMember needs a caller with the OWNER permissions.");
    }

    if (!this.deviceJwtAcquired) {
      callbacks?.onStartRequestUserInteraction?.();
      this.deviceJwtAcquired = true; // simulate device auth interaction
      callbacks?.onEndRequestUserInteraction?.();
    }

    callbacks?.onStartRequestUserInteraction?.();
    // simulate device interaction
    callbacks?.onEndRequestUserInteraction?.();

    callbacks?.onStartRequestUserInteraction?.();
    // simulate device interaction
    callbacks?.onEndRequestUserInteraction?.();

    // rotate the application: bump the index and drop the removed member
    app.members = app.members.filter(m => !sameId(m.id));
    app.index += 1;
    const newTrustchain = buildTrustchain(trustchain.rootId, applicationId, app);

    if (afterRotation) await afterRotation(newTrustchain);

    return newTrustchain;
  }

  async destroyTrustchain(
    trustchain: Trustchain,
    memberCredentials: MemberCredentials,
  ): Promise<void> {
    assertTrustchain(trustchain);
    assertLiveCredentials(memberCredentials);
    roots.delete(trustchain.rootId);
    return;
  }

  async destroyApplication(
    trustchain: Trustchain,
    memberCredentials: MemberCredentials,
  ): Promise<{ trustchainDestroyed: boolean }> {
    this.invalidateJwt();
    assertTrustchain(trustchain);
    assertLiveCredentials(memberCredentials);
    const applicationId = this.context.applicationId;
    const root = roots.get(trustchain.rootId);
    const app = root?.apps.get(applicationId);
    if (!root || !app?.members.some(m => m.id === memberCredentials.pubkey)) {
      throw new TrustchainEjected();
    }
    if (app.closed) {
      return { trustchainDestroyed: false }; // already deactivated
    }

    const anotherApplicationIsOpen = [...root.apps.entries()].some(
      ([id, a]) => id !== applicationId && !a.closed,
    );
    if (!anotherApplicationIsOpen) {
      // last open application: destroy the whole trustchain, as before
      roots.delete(trustchain.rootId);
      return { trustchainDestroyed: true };
    }
    app.closed = true;
    return { trustchainDestroyed: false };
  }

  async addMember(
    trustchain: Trustchain,
    memberCredentials: MemberCredentials,
    member: TrustchainMember,
  ): Promise<void> {
    assertPermissions(member.permissions);
    assertTrustchain(trustchain);
    assertLiveCredentials(memberCredentials);
    const applicationId = this.context.applicationId;
    const root = roots.get(trustchain.rootId) ?? { apps: new Map<number, MockAppState>() };
    roots.set(trustchain.rootId, root);
    let app = root.apps.get(applicationId);
    if (!app) {
      app = { index: 0, closed: false, members: [] };
      root.apps.set(applicationId, app);
    }
    const path = `m/0'/${applicationId}'/${app.index}'`;
    if (app.closed) {
      throw new TrustchainEjected(`application stream ${path} is closed`);
    }
    const current = app.members.find(m => m.id.toLowerCase() === member.id.toLowerCase());
    if (!current) app.members.push({ ...member, permissions: member.permissions >>> 0 });
  }

  encryptUserData(trustchain: Trustchain, input: Uint8Array): Promise<Uint8Array> {
    assertTrustchain(trustchain);
    return Promise.resolve(applyXor(input));
  }

  decryptUserData(trustchain: Trustchain, data: Uint8Array): Promise<Uint8Array> {
    assertTrustchain(trustchain);
    return Promise.resolve(applyXor(data));
  }

  invalidateJwt(): void {
    this.deviceJwtAcquired = false;
  }

  getStreams(): Promise<TrustchainStream[]> {
    return Promise.reject(new Error("getStreams is not mocked"));
  }

  getApplicationStream(): Promise<TrustchainStream | undefined> {
    return Promise.reject(new Error("getApplicationStream is not mocked"));
  }

  addMemberToApplicationWithDevice(): Promise<string> {
    return Promise.reject(new Error("addMemberToApplicationWithDevice is not mocked"));
  }

  addMemberToStreamWithDevice(): Promise<void> {
    return Promise.reject(new Error("addMemberToStreamWithDevice is not mocked"));
  }

  createStreamWithDevice(): Promise<void> {
    return Promise.reject(new Error("createStreamWithDevice is not mocked"));
  }

  prepareApplicationStreamRotationWithDevice(): Promise<Trustchain> {
    return Promise.reject(new Error("prepareApplicationStreamRotationWithDevice is not mocked"));
  }

  closeApplicationStreamWithDevice(): Promise<boolean> {
    return Promise.reject(new Error("closeApplicationStreamWithDevice is not mocked"));
  }

  closeStreamWithDevice(): Promise<boolean> {
    return Promise.reject(new Error("closeStreamWithDevice is not mocked"));
  }

  useDeviceJwt(): void {}

  cacheDeviceJwt(): void {}

  hasOwnDeviceJwt(): boolean {
    return false;
  }

  signStreamCloseWithDevice(): Promise<SignedStreamClose | undefined> {
    return Promise.reject(new Error("signStreamCloseWithDevice is not mocked"));
  }

  sendStreamCloseWithDevice(): Promise<void> {
    return Promise.reject(new Error("sendStreamCloseWithDevice is not mocked"));
  }
}
