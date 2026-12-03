// Read endpoint for the AI bot visit counter. Needs the header x-ai-bot-visits-key equal to the AI_BOT_VISITS_KEY
// environment variable that the owner sets in Netlify (Functions scope); without it nothing is returned.
// GET /_ai-bot-visits?from=YYYY-MM-DD&to=YYYY-MM-DD&format=json|csv   (add &store=test to read draft test counts)
import { getStore } from '@netlify/blobs';
import { createReader } from './_ai-bot/core.js';

export default createReader({ getStore, getEnv: (name) => Netlify.env.get(name) });

export const config = { path: '/_ai-bot-visits', method: ['GET'] };
