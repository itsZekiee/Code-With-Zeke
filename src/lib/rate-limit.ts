import crypto from "node:crypto";
import type { NextRequest } from "next/server";

interface Bucket {
  timestamps: number[];
}

const buckets = new Map<string, Bucket>();

export function extractClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  const realIp = request.headers.get("x-real-ip");
  if (realIp) {
    return realIp.trim();
  }
  return "127.0.0.1";
}

/**
 * Normalizes IPv4 to /24 subnet or IPv6 to /48 prefix and returns a salted SHA-256 hash.
 * Raw IP addresses are never stored in PostgreSQL.
 */
export function hashClientSubnet(rawIp: string): string {
  const salt = process.env.IP_HASH_SALT ?? "dev-local-portfolio-salt";
  let normalized = rawIp;

  if (rawIp.includes(".")) {
    const octets = rawIp.split(".");
    if (octets.length === 4) {
      normalized = `${octets[0]}.${octets[1]}.${octets[2]}.0/24`;
    }
  } else if (rawIp.includes(":")) {
    const groups = rawIp.split(":").slice(0, 3);
    normalized = `${groups.join(":")}::/48`;
  }

  return crypto
    .createHash("sha256")
    .update(`${salt}:${normalized}`)
    .digest("hex");
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

export function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number
): RateLimitResult {
  const now = Date.now();
  const windowStart = now - windowMs;
  const existing = buckets.get(key) ?? { timestamps: [] };
  const recent = existing.timestamps.filter((ts) => ts > windowStart);

  if (recent.length >= limit) {
    const oldest = recent[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + windowMs - now) / 1000)
    );
    buckets.set(key, { timestamps: recent });
    return { allowed: false, remaining: 0, retryAfterSeconds };
  }

  recent.push(now);
  buckets.set(key, { timestamps: recent });
  return {
    allowed: true,
    remaining: Math.max(0, limit - recent.length),
    retryAfterSeconds: 0,
  };
}
