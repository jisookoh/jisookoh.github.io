import { randomBytes } from 'node:crypto';

export interface DistributedLock {
  acquire(key: string, owner: string, ttlMs: number): Promise<boolean>;
  extend(key: string, owner: string, ttlMs: number): Promise<boolean>;
  isHeld(key: string): Promise<boolean>;
  release(key: string, owner: string): Promise<boolean>;
}

interface LockEntry {
  readonly owner: string;
  readonly expiresAt: number;
}

export interface InMemoryDistributedLockOptions {
  readonly now?: () => number;
}

export function createLockOwnerToken(): string {
  return randomBytes(32).toString('base64url');
}

/** Process-local lock. It coordinates one Next.js instance only. */
export class InMemoryDistributedLock implements DistributedLock {
  readonly #entries = new Map<string, LockEntry>();
  readonly #now: () => number;

  constructor(options: InMemoryDistributedLockOptions = {}) {
    this.#now = options.now ?? Date.now;
  }

  async acquire(key: string, owner: string, ttlMs: number): Promise<boolean> {
    validateLockInput(key, owner, ttlMs);
    const current = this.#entries.get(key);
    if (current !== undefined && current.expiresAt > this.#now()) {
      return false;
    }
    this.#entries.set(key, { owner, expiresAt: this.#now() + ttlMs });
    return true;
  }

  async release(key: string, owner: string): Promise<boolean> {
    validateLockInput(key, owner, 1);
    const current = this.#entries.get(key);
    if (current === undefined || current.owner !== owner) {
      return false;
    }
    this.#entries.delete(key);
    return true;
  }

  async extend(key: string, owner: string, ttlMs: number): Promise<boolean> {
    validateLockInput(key, owner, ttlMs);
    const current = this.#entries.get(key);
    if (current === undefined || current.owner !== owner || current.expiresAt <= this.#now()) {
      return false;
    }
    this.#entries.set(key, { owner, expiresAt: this.#now() + ttlMs });
    return true;
  }

  async isHeld(key: string): Promise<boolean> {
    validateLockKey(key);
    const current = this.#entries.get(key);
    if (current === undefined) {
      return false;
    }
    if (current.expiresAt <= this.#now()) {
      this.#entries.delete(key);
      return false;
    }
    return true;
  }
}

export function validateLockInput(key: string, owner: string, ttlMs: number): void {
  validateLockKey(key);
  if (owner.length < 32 || owner.length > 256) {
    throw new TypeError('분산 lock 인자가 올바르지 않습니다.');
  }
  if (!Number.isSafeInteger(ttlMs) || ttlMs <= 0) {
    throw new TypeError('lock ttlMs는 0보다 큰 정수여야 합니다.');
  }
}

export function validateLockKey(key: string): void {
  if (key.length === 0 || key.length > 512) {
    throw new TypeError('분산 lock key가 올바르지 않습니다.');
  }
}
