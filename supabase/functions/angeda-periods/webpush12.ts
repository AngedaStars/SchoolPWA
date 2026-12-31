// Supabase Edge server module. Only the VAPID public key belongs in the client.
import { buildPushPayload } from "npm:@block65/webcrypto-web-push@2.0.0";

export type Pair = { publicKey: string; privateKey: string };
export type Subscription = {
  endpoint: string;
  keys: { p256dh: string; auth: string };
};

const subject = "https://angedastars.github.io/SchoolPWA/";
const curve = { name: "ECDH", namedCurve: "P-256" };

function encode(bytes: Uint8Array): string {
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function decode(value: string): Uint8Array<ArrayBuffer> {
  return Uint8Array.from(atob(value.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
}

export async function createPair(): Promise<Pair> {
  const pair = await crypto.subtle.generateKey(
    { name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"],
  );
  const raw = await crypto.subtle.exportKey("raw", pair.publicKey);
  const { d } = await crypto.subtle.exportKey("jwk", pair.privateKey);
  if (!d || d.length !== 43) throw new Error("Unable to generate the push signing key.");
  return { publicKey: encode(new Uint8Array(raw)), privateKey: d };
}

// Check the unmodified URL before passing it to fetch. Restrict both host and
// push route. Never accept userinfo, ports, rewritten paths or arbitrary hosts.
function provider(endpoint: unknown): endpoint is string {
  if (typeof endpoint !== "string" || endpoint.length > 4096 || /[\s\\#]/.test(endpoint)) return false;
  return /^https:\/\/fcm\.googleapis\.com\/(?:fcm\/send|wp)\/[A-Za-z0-9_:-]{16,}$/.test(endpoint)
    || /^https:\/\/updates\.push\.services\.mozilla\.com\/wpush\/v[12]\/[A-Za-z0-9_-]{16,}={0,2}$/.test(endpoint)
    || /^https:\/\/web\.push\.apple\.com\/[A-Za-z0-9_-]{16,}={0,2}$/.test(endpoint)
    || /^https:\/\/[a-z0-9-]{1,63}\.notify\.windows\.com\/w\/\?token=[A-Za-z0-9%+/_=-]{16,}$/.test(endpoint);
}

export function validSubscription(input: unknown): input is Subscription {
  if (!input || typeof input !== "object" || Array.isArray(input)) return false;
  const { endpoint, keys } = input as Partial<Subscription>;
  if (!provider(endpoint) || !keys || typeof keys !== "object" || Array.isArray(keys)) return false;
  const { p256dh, auth } = keys;
  if (typeof p256dh !== "string" || !/^[A-Za-z0-9_-]{87}$/.test(p256dh)
    || typeof auth !== "string" || !/^[A-Za-z0-9_-]{22}$/.test(auth)) return false;
  const raw = decode(p256dh);
  return raw[0] === 4 && encode(raw) === p256dh && encode(decode(auth)) === auth;
}

// Some Edge runtimes defer point validation until the first ECDH operation.
// Use a fresh ephemeral key and discard the result of the validation step.
export async function validClientKey(sub: unknown): Promise<boolean> {
  if (!validSubscription(sub)) return false;
  try {
    const client = await crypto.subtle.importKey("raw", decode(sub.keys.p256dh), curve, false, []);
    const ephemeral = await crypto.subtle.generateKey(curve, false, ["deriveBits"]);
    await crypto.subtle.deriveBits({ name: "ECDH", public: client }, ephemeral.privateKey, 256);
    return true;
  } catch {
    return false;
  }
}

export async function deliver(pair: Pair, sub: Subscription, starts: number): Promise<number> {
  if (!await validClientKey(sub)) return 410;
  try {
    const request = await buildPushPayload(
      { data: { type: "period", starts },
        options: { ttl: Math.max(1, Math.min(900, Math.floor((starts-Date.now())/1000))), urgency: "high" } },
      { endpoint: sub.endpoint, keys: sub.keys, expirationTime: null },
      { publicKey: pair.publicKey, privateKey: pair.privateKey, subject },
    );
    const res = await fetch(sub.endpoint, {
      ...request, redirect: "error", signal: AbortSignal.timeout(6500),
    });
    await res.body?.cancel().catch(() => {});
    return res.status;
  } catch {
    // Keep endpoint URLs and credentials out of errors, logs and responses.
    return 0;
  }
}

