// Storage Service - Data persistence layer

export interface StorageService {
  get<T>(key: string): Promise<T | null>
  set<T>(key: string, value: T, ttl?: number): Promise<void>
  delete(key: string): Promise<void>
  list(prefix?: string): Promise<string[]>
}

/**
 * Cloudflare KV Storage implementation
 */
export class KVStorageService implements StorageService {
  async get<T>(key: string): Promise<T | null> {
    // TODO: Implement Cloudflare KV get
    console.log('KV get:', key)
    return null
  }

  async set<T>(key: string, value: T, ttl?: number): Promise<void> {
    // TODO: Implement Cloudflare KV set
    console.log('KV set:', { key, value, ttl })
  }

  async delete(key: string): Promise<void> {
    // TODO: Implement Cloudflare KV delete
    console.log('KV delete:', key)
  }

  async list(prefix?: string): Promise<string[]> {
    // TODO: Implement Cloudflare KV list
    console.log('KV list:', prefix)
    return []
  }
}

/**
 * Local Storage implementation (for development)
 */
export class LocalStorageService implements StorageService {
  async get<T>(key: string): Promise<T | null> {
    const item = localStorage.getItem(key)
    return item ? JSON.parse(item) : null
  }

  async set<T>(key: string, value: T): Promise<void> {
    localStorage.setItem(key, JSON.stringify(value))
  }

  async delete(key: string): Promise<void> {
    localStorage.removeItem(key)
  }

  async list(prefix?: string): Promise<string[]> {
    const keys: string[] = []
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)
      if (key && (!prefix || key.startsWith(prefix))) {
        keys.push(key)
      }
    }
    return keys
  }
}

// Factory function
export function createStorageService(type: 'kv' | 'local' = 'local'): StorageService {
  return type === 'kv' ? new KVStorageService() : new LocalStorageService()
}
