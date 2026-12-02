import { getStore } from '@netlify/blobs';

export interface Stored<T> {
  value: T;
  /** Version marker, for writing only if nothing changed since the read */
  tag: string;
}

export interface Storage {
  read<T>(key: string): Promise<Stored<T> | null>;
  /** Returns false, without writing, when the condition no longer holds. */
  write(key: string, value: unknown, condition: 'if-new' | { tag: string }): Promise<boolean>;
  remove(key: string): Promise<void>;
}

/** Netlify Blobs in production. */
export function blobStorage(): Storage {
  const store = getStore({ name: 'ecobin', consistency: 'strong' });
  return {
    async read<T>(key: string) {
      const found = await store.getWithMetadata(key, { type: 'json' });
      return found?.etag ? { value: found.data as T, tag: found.etag } : null;
    },
    async write(key, value, condition) {
      const { modified } = await store.setJSON(
        key,
        value,
        condition === 'if-new' ? { onlyIfNew: true } : { onlyIfMatch: condition.tag },
      );
      return modified;
    },
    remove: (key) => store.delete(key),
  };
}

/** JSON files in .data/, for local development. */
export function fileStorage(): Storage {
  const open = async (key: string) => {
    const fs = await import('node:fs/promises');
    const path = `.data/${key.replace('/', '-')}.json`;
    await fs.mkdir('.data', { recursive: true });
    const text = await fs.readFile(path, 'utf8').catch((error) => {
      if (error.code === 'ENOENT') return null;
      throw error;
    });
    return { fs, path, text };
  };
  return {
    async read<T>(key: string) {
      const { text } = await open(key);
      return text === null ? null : { value: JSON.parse(text) as T, tag: text };
    },
    async write(key, value, condition) {
      const { fs, path, text } = await open(key);
      if (condition === 'if-new' ? text !== null : text !== condition.tag) return false;
      await fs.writeFile(path, JSON.stringify(value));
      return true;
    },
    async remove(key) {
      const { fs, path } = await open(key);
      await fs.rm(path, { force: true });
    },
  };
}
