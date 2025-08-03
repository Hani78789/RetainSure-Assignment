import { ShortenedUrl, ShortenUrlRequest, ShortenUrlResponse, UrlStats } from '../types';
import { generateId, generateShortCode, isValidUrl } from '../utils/generators';

class UrlService {
  private urls: Map<string, ShortenedUrl> = new Map();
  private shortCodeIndex: Map<string, string> = new Map();

  shortenUrl(request: ShortenUrlRequest, userId?: string): ShortenUrlResponse {
    if (!isValidUrl(request.url)) {
      throw new Error('Invalid URL format');
    }

    // Check if URL is already shortened
    const existingUrl = Array.from(this.urls.values())
      .find(url => url.originalUrl === request.url && url.userId === userId);
    
    if (existingUrl) {
      return {
        shortCode: existingUrl.shortCode,
        shortUrl: `${process.env.BASE_URL || 'http://localhost:5000'}/${existingUrl.shortCode}`,
        originalUrl: existingUrl.originalUrl,
      };
    }

    const id = generateId();
    let shortCode: string;
    
    // Ensure unique short code
    do {
      shortCode = generateShortCode();
    } while (this.shortCodeIndex.has(shortCode));

    const shortenedUrl: ShortenedUrl = {
      id,
      originalUrl: request.url,
      shortCode,
      clicks: 0,
      createdAt: new Date(),
      userId,
    };

    this.urls.set(id, shortenedUrl);
    this.shortCodeIndex.set(shortCode, id);

    return {
      shortCode,
      shortUrl: `${process.env.BASE_URL || 'http://localhost:5000'}/${shortCode}`,
      originalUrl: request.url,
    };
  }

  getUrlByShortCode(shortCode: string): ShortenedUrl | null {
    const id = this.shortCodeIndex.get(shortCode);
    if (!id) return null;
    return this.urls.get(id) || null;
  }

  incrementClicks(shortCode: string): void {
    const id = this.shortCodeIndex.get(shortCode);
    if (id) {
      const url = this.urls.get(id);
      if (url) {
        url.clicks++;
        this.urls.set(id, url);
      }
    }
  }

  getStats(shortCode: string): UrlStats | null {
    const url = this.getUrlByShortCode(shortCode);
    if (!url) return null;

    return {
      originalUrl: url.originalUrl,
      shortCode: url.shortCode,
      clicks: url.clicks,
      createdAt: url.createdAt,
    };
  }

  getAllUrls(userId?: string): ShortenedUrl[] {
    return Array.from(this.urls.values())
      .filter(url => !userId || url.userId === userId);
  }
}

export const urlService = new UrlService();