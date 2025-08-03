import { describe, it, expect, beforeEach } from 'vitest';
import { urlService } from '../src/services/UrlService';

describe('UrlService', () => {
  beforeEach(() => {
    // Reset the service for each test
    (urlService as any).urls.clear();
    (urlService as any).shortCodeIndex.clear();
  });

  describe('shortenUrl', () => {
    it('should shorten a valid URL', () => {
      const request = { url: 'https://example.com/very/long/url' };
      const result = urlService.shortenUrl(request);

      expect(result.shortCode).toHaveLength(6);
      expect(result.originalUrl).toBe(request.url);
      expect(result.shortUrl).toContain(result.shortCode);
    });

    it('should throw error for invalid URL', () => {
      const request = { url: 'not-a-valid-url' };
      
      expect(() => urlService.shortenUrl(request)).toThrow('Invalid URL format');
    });

    it('should return existing short code for duplicate URL', () => {
      const request = { url: 'https://example.com/test' };
      
      const result1 = urlService.shortenUrl(request);
      const result2 = urlService.shortenUrl(request);

      expect(result1.shortCode).toBe(result2.shortCode);
    });
  });

  describe('getUrlByShortCode', () => {
    it('should return URL data for valid short code', () => {
      const request = { url: 'https://example.com/test' };
      const shortened = urlService.shortenUrl(request);
      
      const found = urlService.getUrlByShortCode(shortened.shortCode);
      
      expect(found).toBeDefined();
      expect(found?.originalUrl).toBe(request.url);
      expect(found?.clicks).toBe(0);
    });

    it('should return null for invalid short code', () => {
      const found = urlService.getUrlByShortCode('invalid');
      expect(found).toBeNull();
    });
  });

  describe('incrementClicks', () => {
    it('should increment click count', () => {
      const request = { url: 'https://example.com/test' };
      const shortened = urlService.shortenUrl(request);
      
      urlService.incrementClicks(shortened.shortCode);
      
      const url = urlService.getUrlByShortCode(shortened.shortCode);
      expect(url?.clicks).toBe(1);
    });
  });

  describe('getStats', () => {
    it('should return correct stats', () => {
      const request = { url: 'https://example.com/test' };
      const shortened = urlService.shortenUrl(request);
      
      urlService.incrementClicks(shortened.shortCode);
      urlService.incrementClicks(shortened.shortCode);
      
      const stats = urlService.getStats(shortened.shortCode);
      
      expect(stats).toBeDefined();
      expect(stats?.clicks).toBe(2);
      expect(stats?.originalUrl).toBe(request.url);
      expect(stats?.shortCode).toBe(shortened.shortCode);
    });
  });
});