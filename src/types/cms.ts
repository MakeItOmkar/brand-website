/**
 * Framework-agnostic contract for a future CMS or API adapter.
 */
export interface ContentRepository<T> {
  getAll(): Promise<T[]>;
  getBySlug(slug: string): Promise<T | null>;
}
