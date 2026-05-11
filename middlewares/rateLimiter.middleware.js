// middlewares/rateLimiter.middleware.js
const inMemoryStore = new Map();
const WINDOW_MS = 60000; // 1 minute

function rateLimiter() {
  return (req, res, next) => {
    if (req.method !== 'POST') return next(); // Only limit creation routes

    const key = req.ip;
    const now = Date.now();
    const hits = (inMemoryStore.get(key) || []).filter(t => t > now - WINDOW_MS);

    if (hits.length >= 10) { // Limit: 10 per minute
      return res.status(429).json({ error: 'Too Many Requests' });
    }

    hits.push(now);
    inMemoryStore.set(key, hits);
    next();
  };
}