/**
 * Storage Adapter Interface
 * 
 * Generic interface for storage operations
 */

export interface StorageAdapter<T> {
  getAll(): T[];
  getById(id: string): T | null;
  create(item: Partial<T>): T;
  update(id: string, updates: Partial<T>): T | null;
  delete(id: string): boolean;
  clear(): void;
  count(): number;
}

export class StorageError extends Error {
  constructor(message: string, public code: string) {
    super(message);
    this.name = 'StorageError';
  }
}
