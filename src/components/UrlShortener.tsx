import React, { useState, useEffect } from 'react';
import { ShortenUrlResponse, UrlStats } from '../types';
import { Link, BarChart3, Copy, ExternalLink } from 'lucide-react';

interface UrlShortenerProps {
  token?: string;
}

export default function UrlShortener({ token }: UrlShortenerProps) {
  const [url, setUrl] = useState('');
  const [shortenedUrl, setShortenedUrl] = useState<ShortenUrlResponse | null>(null);
  const [stats, setStats] = useState<UrlStats | null>(null);
  const [loading, setLoading] = useState(false);
  const [statsLoading, setStatsLoading] = useState(false);

  const handleShortenUrl = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    setLoading(true);
    try {
      const headers: HeadersInit = {
        'Content-Type': 'application/json',
      };
      
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      const response = await fetch('http://localhost:5000/api/urls/shorten', {
        method: 'POST',
        headers,
        body: JSON.stringify({ url }),
      });
      
      const data = await response.json();
      if (data.success) {
        setShortenedUrl(data.data);
        setUrl('');
      } else {
        alert(data.error || 'Failed to shorten URL');
      }
    } catch (error) {
      console.error('Failed to shorten URL:', error);
      alert('Failed to shorten URL');
    } finally {
      setLoading(false);
    }
  };

  const handleGetStats = async (shortCode: string) => {
    setStatsLoading(true);
    try {
      const response = await fetch(`http://localhost:5000/api/urls/stats/${shortCode}`);
      const data = await response.json();
      if (data.success) {
        setStats(data.data);
      } else {
        alert(data.error || 'Failed to get stats');
      }
    } catch (error) {
      console.error('Failed to get stats:', error);
      alert('Failed to get stats');
    } finally {
      setStatsLoading(false);
    }
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      alert('Copied to clipboard!');
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link className="w-8 h-8 text-green-600" />
        <h2 className="text-2xl font-bold text-gray-900">URL Shortener</h2>
      </div>

      {/* URL Shortening Form */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <form onSubmit={handleShortenUrl} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Enter URL to shorten
            </label>
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com/very/long/url"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 font-medium"
          >
            {loading ? 'Shortening...' : 'Shorten URL'}
          </button>
        </form>
      </div>

      {/* Shortened URL Result */}
      {shortenedUrl && (
        <div className="bg-green-50 border border-green-200 p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-green-800 mb-4">URL Shortened Successfully!</h3>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-green-700 mb-1">Short URL</label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={shortenedUrl.shortUrl}
                  readOnly
                  className="flex-1 px-3 py-2 bg-white border border-green-300 rounded-lg"
                />
                <button
                  onClick={() => copyToClipboard(shortenedUrl.shortUrl)}
                  className="p-2 text-green-600 hover:text-green-800 transition-colors"
                  title="Copy to clipboard"
                >
                  <Copy className="w-4 h-4" />
                </button>
                <a
                  href={shortenedUrl.shortUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-green-600 hover:text-green-800 transition-colors"
                  title="Open in new tab"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-green-700 mb-1">Original URL</label>
              <input
                type="text"
                value={shortenedUrl.originalUrl}
                readOnly
                className="w-full px-3 py-2 bg-white border border-green-300 rounded-lg text-sm"
              />
            </div>
            <button
              onClick={() => handleGetStats(shortenedUrl.shortCode)}
              disabled={statsLoading}
              className="flex items-center gap-2 text-green-600 hover:text-green-800 transition-colors font-medium"
            >
              <BarChart3 className="w-4 h-4" />
              {statsLoading ? 'Loading Stats...' : 'View Analytics'}
            </button>
          </div>
        </div>
      )}

      {/* URL Statistics */}
      {stats && (
        <div className="bg-blue-50 border border-blue-200 p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-blue-800 mb-4">URL Analytics</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{stats.clicks}</div>
              <div className="text-sm text-gray-600">Total Clicks</div>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <div className="text-lg font-semibold text-blue-600">{stats.shortCode}</div>
              <div className="text-sm text-gray-600">Short Code</div>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <div className="text-sm font-semibold text-blue-600">
                {new Date(stats.createdAt).toLocaleDateString()}
              </div>
              <div className="text-sm text-gray-600">Created Date</div>
            </div>
          </div>
          <div className="mt-4">
            <label className="block text-sm font-medium text-blue-700 mb-1">Original URL</label>
            <div className="text-sm text-gray-600 break-all bg-white p-2 rounded border">
              {stats.originalUrl}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}