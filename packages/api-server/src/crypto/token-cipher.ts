import { createCipheriv, createDecipheriv, createHash, randomBytes } from 'node:crypto';

const ALGORITHM = 'aes-256-gcm';
const IV_BYTES = 12;
const AUTH_TAG_BYTES = 16;
const FORMAT_VERSION = 'v1';

interface CipherKey {
  readonly version: string;
  readonly key: Buffer;
}

export interface TokenCipherOptions {
  readonly currentKeyVersion: string;
  /** Keys must decode to exactly 32 bytes (base64 or base64url). */
  readonly keys: Readonly<Record<string, string | Uint8Array>>;
}

export class TokenCipherError extends Error {
  readonly code = 'TOKEN_CIPHER_ERROR';
  readonly kind: 'invalid-payload' | 'unknown-key';

  constructor(
    message = '암호화된 토큰 데이터를 처리할 수 없습니다.',
    options: ErrorOptions & { readonly kind?: 'invalid-payload' | 'unknown-key' } = {},
  ) {
    super(message, options);
    this.name = 'TokenCipherError';
    this.kind = options.kind ?? 'invalid-payload';
  }
}

/**
 * Versioned AES-256-GCM cipher. The caller supplies session-specific AAD so a
 * ciphertext copied to another session cannot be decrypted there.
 */
export class TokenCipher {
  readonly #currentKey: CipherKey;
  readonly #keys: ReadonlyMap<string, Buffer>;

  constructor(options: TokenCipherOptions) {
    if (!/^[A-Za-z0-9_-]{1,32}$/.test(options.currentKeyVersion)) {
      throw new TypeError('키 버전 형식이 올바르지 않습니다.');
    }

    const keys = new Map<string, Buffer>();
    for (const [version, encodedKey] of Object.entries(options.keys)) {
      const key = decodeKey(encodedKey);
      if (key.byteLength !== 32) {
        throw new TypeError(`키 ${version}은 32byte여야 합니다.`);
      }
      keys.set(version, key);
    }

    const current = keys.get(options.currentKeyVersion);
    if (current === undefined) {
      throw new TypeError('현재 키 버전에 해당하는 키가 없습니다.');
    }
    this.#keys = keys;
    this.#currentKey = { version: options.currentKeyVersion, key: current };
  }

  encrypt(plaintext: string, associatedData: string): string {
    const iv = randomBytes(IV_BYTES);
    const cipher = createCipheriv(ALGORITHM, this.#currentKey.key, iv, {
      authTagLength: AUTH_TAG_BYTES,
    });
    cipher.setAAD(Buffer.from(associatedData, 'utf8'));
    const ciphertext = Buffer.concat([cipher.update(plaintext, 'utf8'), cipher.final()]);
    const authTag = cipher.getAuthTag();

    return [
      FORMAT_VERSION,
      this.#currentKey.version,
      iv.toString('base64url'),
      authTag.toString('base64url'),
      ciphertext.toString('base64url'),
    ].join('.');
  }

  decrypt(payload: string, associatedData: string): string {
    if (payload.length === 0 || payload.length > 524_288) {
      throw new TokenCipherError();
    }

    const parts = payload.split('.');
    if (parts.length !== 5) {
      throw new TokenCipherError();
    }
    const [format, keyVersion, encodedIv, encodedTag, encodedCiphertext] = parts;
    if (
      format !== FORMAT_VERSION ||
      keyVersion === undefined ||
      encodedIv === undefined ||
      encodedTag === undefined ||
      encodedCiphertext === undefined
    ) {
      throw new TokenCipherError();
    }

    const key = this.#keys.get(keyVersion);
    if (key === undefined) {
      throw new TokenCipherError('알 수 없는 암호화 키 버전입니다.', {
        kind: 'unknown-key',
      });
    }

    try {
      const iv = Buffer.from(encodedIv, 'base64url');
      const authTag = Buffer.from(encodedTag, 'base64url');
      if (iv.byteLength !== IV_BYTES || authTag.byteLength !== AUTH_TAG_BYTES) {
        throw new TokenCipherError();
      }

      const decipher = createDecipheriv(ALGORITHM, key, iv, {
        authTagLength: AUTH_TAG_BYTES,
      });
      decipher.setAAD(Buffer.from(associatedData, 'utf8'));
      decipher.setAuthTag(authTag);
      return Buffer.concat([
        decipher.update(Buffer.from(encodedCiphertext, 'base64url')),
        decipher.final(),
      ]).toString('utf8');
    } catch (error: unknown) {
      if (error instanceof TokenCipherError) {
        throw error;
      }
      throw new TokenCipherError(undefined, { cause: error });
    }
  }
}

/** Hashes arbitrary deployment secrets into a valid AES-256 key. Prefer a random 32-byte key. */
export function deriveTokenCipherKey(secret: string): string {
  if (secret.length < 32) {
    throw new TypeError('암호화 secret은 최소 32자여야 합니다.');
  }
  return createHash('sha256').update(secret, 'utf8').digest('base64url');
}

function decodeKey(encodedKey: string | Uint8Array): Buffer {
  if (typeof encodedKey !== 'string') {
    return Buffer.from(encodedKey);
  }
  return Buffer.from(encodedKey, 'base64url');
}
