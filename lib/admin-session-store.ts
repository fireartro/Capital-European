import "server-only";

import { neon } from "@neondatabase/serverless";
import { createHash, randomBytes } from "node:crypto";

type SessionRecord = {
  expiresAt: number;
  lastSeenAt: number;
};

type AdminSessionStatus = {
  expiresAt: string;
};

const localSessions = new Map<string, SessionRecord>();
const localLoginAttempts = new Map<string, { count: number; resetAt: number }>();

function databaseUrl() {
  return process.env.DATABASE_URL?.trim() || process.env.POSTGRES_URL?.trim() || "";
}

function tokenHash(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

function database() {
  const url = databaseUrl();
  if (!url) throw new Error("DATABASE_URL nu este configurat pentru sesiunile de administrare.");
  return neon(url);
}

async function ensureSessionTable() {
  const sql = database();
  await sql`
    CREATE TABLE IF NOT EXISTS capital_european_admin_sessions (
      token_hash TEXT PRIMARY KEY,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      expires_at TIMESTAMPTZ NOT NULL,
      last_seen_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      revoked_at TIMESTAMPTZ
    )
  `;
  return sql;
}

async function ensureLoginAttemptTable() {
  const sql = database();
  await sql`
    CREATE TABLE IF NOT EXISTS capital_european_admin_login_attempts (
      attempt_key TEXT PRIMARY KEY,
      attempt_count INTEGER NOT NULL DEFAULT 0,
      reset_at TIMESTAMPTZ NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
  return sql;
}

function pruneLocalSessions(now: number) {
  for (const [hash, session] of localSessions) {
    if (session.expiresAt <= now) localSessions.delete(hash);
  }
}

export function hasPersistentAdminSessionStorage() {
  return Boolean(databaseUrl());
}

export async function createAdminSessionRecord(durationSeconds: number) {
  const token = randomBytes(32).toString("base64url");
  const hash = tokenHash(token);
  const now = Date.now();
  const expiresAt = new Date(now + durationSeconds * 1000);

  if (hasPersistentAdminSessionStorage()) {
    const sql = await ensureSessionTable();
    await sql`
      DELETE FROM capital_european_admin_sessions
      WHERE expires_at <= NOW() OR revoked_at IS NOT NULL
    `;
    await sql`
      INSERT INTO capital_european_admin_sessions (token_hash, expires_at, last_seen_at)
      VALUES (${hash}, ${expiresAt.toISOString()}, NOW())
    `;
  } else if (process.env.NODE_ENV !== "production") {
    pruneLocalSessions(now);
    localSessions.set(hash, { expiresAt: expiresAt.getTime(), lastSeenAt: now });
  } else {
    throw new Error("Stocarea persistentă a sesiunilor admin nu este configurată.");
  }

  return { token, expiresAt: expiresAt.toISOString() };
}

export async function verifyAdminSessionRecord(token: string | undefined, idleTimeoutSeconds: number): Promise<AdminSessionStatus | null> {
  if (!token || token.length < 32 || token.length > 128) return null;
  const hash = tokenHash(token);
  const now = Date.now();

  if (hasPersistentAdminSessionStorage()) {
    const sql = await ensureSessionTable();
    const rows = await sql`
      UPDATE capital_european_admin_sessions
      SET last_seen_at = NOW()
      WHERE token_hash = ${hash}
        AND revoked_at IS NULL
        AND expires_at > NOW()
        AND last_seen_at > NOW() - ${idleTimeoutSeconds} * INTERVAL '1 second'
      RETURNING expires_at
    `;
    const row = rows[0];
    if (!row) return null;
    return { expiresAt: new Date(String(row.expires_at)).toISOString() };
  }

  if (process.env.NODE_ENV === "production") return null;
  pruneLocalSessions(now);
  const session = localSessions.get(hash);
  if (!session || session.lastSeenAt <= now - idleTimeoutSeconds * 1000) {
    localSessions.delete(hash);
    return null;
  }
  session.lastSeenAt = now;
  return { expiresAt: new Date(session.expiresAt).toISOString() };
}

export async function revokeAdminSessionRecord(token: string | undefined) {
  if (!token) return;
  const hash = tokenHash(token);
  if (hasPersistentAdminSessionStorage()) {
    const sql = await ensureSessionTable();
    await sql`
      UPDATE capital_european_admin_sessions
      SET revoked_at = NOW()
      WHERE token_hash = ${hash} AND revoked_at IS NULL
    `;
    return;
  }
  localSessions.delete(hash);
}

export async function consumeAdminLoginAttempt(key: string, maximumAttempts: number, windowSeconds: number) {
  const now = Date.now();
  const resetAt = new Date(now + windowSeconds * 1000);

  if (hasPersistentAdminSessionStorage()) {
    const sql = await ensureLoginAttemptTable();
    await sql`DELETE FROM capital_european_admin_login_attempts WHERE reset_at <= NOW()`;
    const rows = await sql`
      INSERT INTO capital_european_admin_login_attempts (attempt_key, attempt_count, reset_at, updated_at)
      VALUES (${key}, 1, ${resetAt.toISOString()}, NOW())
      ON CONFLICT (attempt_key)
      DO UPDATE SET
        attempt_count = CASE
          WHEN capital_european_admin_login_attempts.reset_at <= NOW() THEN 1
          ELSE LEAST(capital_european_admin_login_attempts.attempt_count + 1, ${maximumAttempts + 1})
        END,
        reset_at = CASE
          WHEN capital_european_admin_login_attempts.reset_at <= NOW() THEN EXCLUDED.reset_at
          ELSE capital_european_admin_login_attempts.reset_at
        END,
        updated_at = NOW()
      RETURNING attempt_count
    `;
    const count = Number(rows[0]?.attempt_count);
    if (!Number.isInteger(count) || count < 1) throw new Error("Admin login rate limit unavailable.");
    return count > maximumAttempts;
  }

  if (process.env.NODE_ENV === "production") throw new Error("Persistent Admin login rate limit is not configured.");

  for (const [attemptKey, attempt] of localLoginAttempts) {
    if (attempt.resetAt <= now) localLoginAttempts.delete(attemptKey);
  }
  const current = localLoginAttempts.get(key);
  if (!current) {
    localLoginAttempts.set(key, { count: 1, resetAt: resetAt.getTime() });
    return false;
  }
  current.count = Math.min(current.count + 1, maximumAttempts + 1);
  return current.count > maximumAttempts;
}

export async function clearAdminLoginAttempts(key: string) {
  if (hasPersistentAdminSessionStorage()) {
    const sql = await ensureLoginAttemptTable();
    await sql`
      DELETE FROM capital_european_admin_login_attempts
      WHERE attempt_key = ${key}
    `;
    return;
  }
  localLoginAttempts.delete(key);
}
