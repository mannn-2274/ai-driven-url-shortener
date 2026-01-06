import {
  getAllUrls,
  getUrlByShortCode,
  createUrl,
  deleteUrl,
  updateUrl,
} from '@/lib/storage/urlStorage';
import { ShortUrl } from '@/types/url.types';

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};

  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value;
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
  };
})();

Object.defineProperty(global, 'localStorage', {
  value: localStorageMock,
});

describe('urlStorage', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  describe('getAllUrls', () => {
    it('should return empty array when no URLs exist', () => {
      const urls = getAllUrls();
      expect(urls).toEqual([]);
    });

    it('should return all stored URLs', () => {
      const mockUrls: ShortUrl[] = [
        {
          id: '1',
          originalUrl: 'https://example.com',
          shortCode: 'abc123',
          createdAt: new Date().toISOString(),
          clickCount: 0,
        },
        {
          id: '2',
          originalUrl: 'https://example.org',
          shortCode: 'def456',
          createdAt: new Date().toISOString(),
          clickCount: 0,
        },
      ];

      localStorage.setItem('urls', JSON.stringify(mockUrls));
      const urls = getAllUrls();
      expect(urls).toHaveLength(2);
      expect(urls[0].shortCode).toBe('abc123');
      expect(urls[1].shortCode).toBe('def456');
    });

    it('should return all URLs in storage order', () => {
      const mockUrls: ShortUrl[] = [
        {
          id: '1',
          originalUrl: 'https://example.com',
          shortCode: 'abc123',
          createdAt: new Date('2024-01-01').toISOString(),
          clickCount: 0,
        },
        {
          id: '2',
          originalUrl: 'https://example.org',
          shortCode: 'def456',
          createdAt: new Date('2024-01-03').toISOString(),
          clickCount: 0,
        },
        {
          id: '3',
          originalUrl: 'https://example.net',
          shortCode: 'ghi789',
          createdAt: new Date('2024-01-02').toISOString(),
          clickCount: 0,
        },
      ];

      localStorage.setItem('urls', JSON.stringify(mockUrls));
      const urls = getAllUrls();
      expect(urls).toHaveLength(3);
      expect(urls[0].shortCode).toBe('abc123');
      expect(urls[1].shortCode).toBe('def456');
      expect(urls[2].shortCode).toBe('ghi789');
    });
  });

  describe('getUrlByShortCode', () => {
    it('should return null when URL not found', () => {
      const url = getUrlByShortCode('nonexistent');
      expect(url).toBeNull();
    });

    it('should return URL when found', () => {
      const mockUrl: ShortUrl = {
        id: '1',
        originalUrl: 'https://example.com',
        shortCode: 'abc123',
        createdAt: new Date().toISOString(),
        clickCount: 0,
      };

      localStorage.setItem('urls', JSON.stringify([mockUrl]));
      const url = getUrlByShortCode('abc123');
      expect(url).not.toBeNull();
      expect(url?.originalUrl).toBe('https://example.com');
    });

    it('should be case-sensitive for short codes', () => {
      const mockUrl: ShortUrl = {
        id: '1',
        originalUrl: 'https://example.com',
        shortCode: 'AbC123',
        createdAt: new Date().toISOString(),
        clickCount: 0,
      };

      localStorage.setItem('urls', JSON.stringify([mockUrl]));
      expect(getUrlByShortCode('AbC123')).not.toBeNull();
      expect(getUrlByShortCode('abc123')).toBeNull();
      expect(getUrlByShortCode('ABC123')).toBeNull();
    });
  });

  describe('createUrl', () => {
    it('should create a new URL with generated short code', () => {
      const newUrl = {
        originalUrl: 'https://example.com',
      };

      const created = createUrl(newUrl);
      expect(created.id).toBeDefined();
      expect(created.createdAt).toBeDefined();
      expect(created.clickCount).toBe(0);
      expect(created.originalUrl).toBe('https://example.com');
      expect(created.shortCode).toHaveLength(6); // Generated code
    });

    it('should create URL with custom short code', () => {
      const newUrl = {
        originalUrl: 'https://example.com',
        customShortCode: 'abc123',
      };

      const created = createUrl(newUrl);
      expect(created.shortCode).toBe('abc123');
    });

    it('should persist URL to localStorage', () => {
      const newUrl = {
        originalUrl: 'https://example.com',
        customShortCode: 'abc123',
      };

      createUrl(newUrl);
      const urls = getAllUrls();
      expect(urls).toHaveLength(1);
      expect(urls[0].shortCode).toBe('abc123');
    });

    it('should create URL with optional description', () => {
      const newUrl = {
        originalUrl: 'https://example.com',
        customShortCode: 'abc123',
        description: 'Test link with description',
      };

      const created = createUrl(newUrl);
      expect(created.description).toBe('Test link with description');
    });

    it('should throw error for duplicate short code', () => {
      const url1 = {
        originalUrl: 'https://example.com',
        customShortCode: 'abc123',
      };

      const url2 = {
        originalUrl: 'https://example.org',
        customShortCode: 'abc123',
      };

      createUrl(url1);
      expect(() => createUrl(url2)).toThrow('Short code "abc123" already exists');
    });
  });

  describe('deleteUrl', () => {
    it('should return false when URL not found', () => {
      const result = deleteUrl('nonexistent');
      expect(result).toBe(false);
    });

    it('should delete URL and return true when found', () => {
      const mockUrl: ShortUrl = {
        id: '1',
        originalUrl: 'https://example.com',
        shortCode: 'abc123',
        createdAt: new Date().toISOString(),
        clickCount: 0,
      };

      localStorage.setItem('urls', JSON.stringify([mockUrl]));
      const result = deleteUrl('1');
      expect(result).toBe(true);
      expect(getAllUrls()).toHaveLength(0);
    });

    it('should only delete specified URL', () => {
      const mockUrls: ShortUrl[] = [
        {
          id: '1',
          originalUrl: 'https://example.com',
          shortCode: 'abc123',
          createdAt: new Date().toISOString(),
          clickCount: 0,
        },
        {
          id: '2',
          originalUrl: 'https://example.org',
          shortCode: 'def456',
          createdAt: new Date().toISOString(),
          clickCount: 0,
        },
      ];

      localStorage.setItem('urls', JSON.stringify(mockUrls));
      deleteUrl('1');
      const remaining = getAllUrls();
      expect(remaining).toHaveLength(1);
      expect(remaining[0].id).toBe('2');
    });
  });

  describe('updateUrl', () => {
    it('should return null when URL not found', () => {
      const result = updateUrl('nonexistent', { clickCount: 5 });
      expect(result).toBeNull();
    });

    it('should update URL fields', () => {
      const mockUrl: ShortUrl = {
        id: '1',
        originalUrl: 'https://example.com',
        shortCode: 'abc123',
        createdAt: new Date().toISOString(),
        clickCount: 0,
        description: null,
      };

      localStorage.setItem('urls', JSON.stringify([mockUrl]));
      const updated = updateUrl('1', {
        clickCount: 5,
        description: 'Updated description',
      });

      expect(updated).not.toBeNull();
      expect(updated?.clickCount).toBe(5);
      expect(updated?.description).toBe('Updated description');
      expect(updated?.originalUrl).toBe('https://example.com'); // unchanged
    });

    it('should persist updates to localStorage', () => {
      const mockUrl: ShortUrl = {
        id: '1',
        originalUrl: 'https://example.com',
        shortCode: 'abc123',
        createdAt: new Date().toISOString(),
        clickCount: 0,
      };

      localStorage.setItem('urls', JSON.stringify([mockUrl]));
      updateUrl('1', { clickCount: 10 });

      const urls = getAllUrls();
      expect(urls).toHaveLength(1);
      expect(urls[0].clickCount).toBe(10);
    });

    it('should allow updating all fields including id and createdAt', () => {
      const mockUrl: ShortUrl = {
        id: '1',
        originalUrl: 'https://example.com',
        shortCode: 'abc123',
        createdAt: new Date('2024-01-01').toISOString(),
        clickCount: 0,
      };

      localStorage.setItem('urls', JSON.stringify([mockUrl]));
      const updated = updateUrl('1', {
        id: '999',
        createdAt: new Date('2025-01-01').toISOString(),
        clickCount: 10,
      });

      // Current implementation allows changing any field
      expect(updated?.id).toBe('999');
      expect(updated?.createdAt).toBe(new Date('2025-01-01').toISOString());
      expect(updated?.clickCount).toBe(10);
    });
  });
});
