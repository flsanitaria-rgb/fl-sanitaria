export default async function handler(req, res) {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  const folder = req.query.folder || '';
  const auth = Buffer.from(`${apiKey}:${apiSecret}`).toString('base64');
  const expression = folder ? `folder="${folder}"` : 'resource_type:image';
  try {
    const response = await fetch(`https://cloudinary.com{cloudName}/resources/search`, {
      method: 'POST',
      headers: { Authorization: `Basic ${auth}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ expression, max_results: 100 }),
    });
    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
