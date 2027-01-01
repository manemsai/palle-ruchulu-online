import crypto from 'node:crypto';

const connectionString =
  process.env.DATABASE_URL || process.env.POSTGRES_URL || '';

async function query(sql, params = []) {
  if (!connectionString) throw new Error('Database is not configured.');
  const host = new URL(connectionString).hostname;
  const endpoint =
    'https://api.' + host.split('.').slice(1).join('.') + '/sql';
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Neon-Connection-String': connectionString,
    },
    body: JSON.stringify({ query: sql, params }),
  });
  const data = await response.json().catch(() => null);
  if (!response.ok || !data || !Array.isArray(data.rows)) {
    throw new Error('Database query failed.');
  }
  return data.rows;
}

async function ensureTable() { await query('ALTER TABLE reviews ALTER COLUMN product DROP NOT NULL').catch(() => {});
  await query(
    'CREATE TABLE IF NOT EXISTS reviews (' +
      'id BIGSERIAL PRIMARY KEY, ' +
      'name TEXT NOT NULL, ' +
      'product TEXT, ' +
      'rating INT NOT NULL CHECK (rating BETWEEN 1 AND 5), ' +
      'review TEXT NOT NULL, ' +
      'ip_hash TEXT, ' +
      'created_at TIMESTAMPTZ NOT NULL DEFAULT now())'
  );
  // One-time date correction: these five reviews were received in Nov/Dec 2026
  // and entered on Jan 1, 2027. Idempotent: matches exact name + review text.
  const dateFixes = [
    ['Ravi', 'Prawns pickle quality is excellent%', '2026-11-18 12:00:00+00'],
    ['Mohan', 'Gongura pickle tastes exactly like home%', '2026-11-27 12:00:00+00'],
    ['Venkat', 'Chicken pickle is superb%', '2026-12-06 12:00:00+00'],
    ['Sowmya', 'Kakarakaya pickle is very good%', '2026-12-15 12:00:00+00'],
    ['Dinah', 'Podulu are excellent quality%', '2026-12-24 12:00:00+00'],
  ];
  for (const [name, prefix, when] of dateFixes) {
    await query(
      'UPDATE reviews SET created_at = $3::timestamptz WHERE name = $1 AND review LIKE $2 AND created_at <> $3::timestamptz',
      [name, prefix, when]
    ).catch(() => {});
  }

}

function send(res, status, body) {
  res.setHeader('Cache-Control', 'no-store');
  return res.status(status).json(body);
}

const spamPattern =
  /(https?:\/\/|www\.|\b(casino|viagra|crypto giveaway|free money|buy followers)\b)/i;

export default async function handler(req, res) {
  try {
    if (req.method === 'GET') {
      await ensureTable();
      const reviews = await query(
        'SELECT id, name, product, rating, review, created_at ' +
          'FROM reviews ORDER BY created_at DESC, id DESC LIMIT 50'
      );
      const stats = await query(
        'SELECT COUNT(*)::int AS count, ' +
          'COALESCE(AVG(rating), 0)::float AS average FROM reviews'
      );
      return send(res, 200, {
        reviews,
        count: stats[0] ? stats[0].count : 0,
        average: stats[0] ? stats[0].average : 0,
      });
    }
    if (req.method !== 'POST') {
      return send(res, 405, { error: 'Method not allowed.' });
    }
    const body =
      typeof req.body === 'string'
        ? JSON.parse(req.body || '{}')
        : req.body || {};
    const name = String(body.name || '').trim();
    const product = String(body.product || '').trim();
    const review = String(body.review || '').trim();
    const rating = Number(body.rating);
    if (body.website) {
      return send(res, 400, { error: 'Your review could not be posted.' });
    }
    if (name.length < 2 || name.length > 60) {
      return send(res, 400, { error: 'Please enter your name (2 to 60 characters).' });
    }
    if (product.length > 80) {
      return send(res, 400, { error: 'Product name is too long.' });
    }
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return send(res, 400, { error: 'Please choose a star rating.' });
    }
    if (review.length < 3 || review.length > 1000) {
      return send(res, 400, { error: 'Please write a review (3 to 1000 characters).' });
    }
    if (spamPattern.test(name + ' ' + product + ' ' + review)) {
      return send(res, 400, { error: 'Please remove links or promotional text and try again.' });
    }
    await ensureTable();
    const forwarded = String(req.headers['x-forwarded-for'] || '');
    const ip = forwarded.split(',')[0].trim() || 'unknown';
    const ipHash = crypto.createHash('sha256').update(ip).digest('hex');
    const recent = await query(
      'SELECT COUNT(*)::int AS count FROM reviews ' +
        "WHERE ip_hash = $1 AND created_at > now() - interval '1 hour'",
      [ipHash]
    );
    if (recent[0] && recent[0].count >= 3) {
      return send(res, 429, { error: 'Thank you! You have already posted a few reviews recently. Please try again after an hour.' });
    }
    const rows = await query(
      'INSERT INTO reviews (name, product, rating, review, ip_hash) ' +
        'VALUES ($1, $2, $3, $4, $5) ' +
        'RETURNING id, name, product, rating, review, created_at',
      [name, product, rating, review, ipHash]
    );
    return send(res, 201, { review: rows[0] });
  } catch (error) {
    return send(res, 500, { error: 'Reviews are unavailable right now. Please try again shortly.' });
  }
}
