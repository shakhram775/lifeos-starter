export default async function handler(req, res) {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
  const path = req.url.replace('/api', '');
  const r = await fetch(`${apiUrl}${path}`, {
    method: req.method,
    headers: { 'Content-Type': 'application/json' },
    body: req.body && JSON.stringify(req.body)
  });
  const data = await r.json();
  res.status(r.status).json(data);
}
