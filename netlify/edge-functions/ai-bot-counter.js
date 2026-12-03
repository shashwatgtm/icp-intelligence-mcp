// AI bot visit counter: see _ai-bot/core.js for what is counted and what is never stored.
import { getStore } from '@netlify/blobs';
import { createCounter } from './_ai-bot/core.js';

export default createCounter({ getStore });

export const config = {
  path: '/*',
  excludedPath: ['/api', '/api/*', '/mcp', '/mcp/*', '/mcp-sse', '/mcp-sse/*', '/.netlify/*', '/_ai-bot-visits', '/tools/icp-intelligence/api/*',
    '/assets/*', '/images/*', '/og/*', '/*.css', '/*.js', '/*.mjs', '/*.map', '/*.json', '/*.png', '/*.jpg', '/*.jpeg', '/*.gif', '/*.svg',
    '/*.webp', '/*.avif', '/*.ico', '/*.woff', '/*.woff2', '/*.ttf', '/*.pdf', '/*.webmanifest', '/*.mp4', '/*.zip'],
  method: ['GET'],
  onError: 'bypass',
};
