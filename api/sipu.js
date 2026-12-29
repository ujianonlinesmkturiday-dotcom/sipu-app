export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }
  const gasUrl = process.env.GAS_WEB_APP_URL;
  if (!gasUrl) return res.status(503).json({ success: false, error: 'Backend SIPU belum dikonfigurasi.' });
  try {
    const upstream = await fetch(gasUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(req.body || {}),
      redirect: 'follow'
    });
    const raw = await upstream.text();
    let data;
    try { data = JSON.parse(raw); } catch { throw new Error('Respons backend GAS bukan JSON yang valid.'); }
    return res.status(200).json(data);
  } catch (error) {
    return res.status(502).json({ success: false, error: 'Tidak dapat menghubungi backend SIPU.', detail: error.message });
  }
}
