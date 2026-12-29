/**
 * SIPU server-side proxy to the bound Google Apps Script Web App.
 * Configure GAS_WEB_APP_URL in Vercel project settings.
 */
module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ success: false, error: 'Method not allowed.' });
  }

  const gasUrl = process.env.GAS_WEB_APP_URL;
  if (!gasUrl) {
    return res.status(500).json({
      success: false,
      error: 'Backend SIPU belum dikonfigurasi (GAS_WEB_APP_URL).'
    });
  }

  let payload = req.body;
  try {
    if (typeof payload === 'string') payload = JSON.parse(payload);
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error('Invalid request body.');
    }
    if (typeof payload.method !== 'string' || !Array.isArray(payload.args)) {
      throw new Error('Format request API tidak valid.');
    }
  } catch (error) {
    return res.status(400).json({ success: false, error: error.message });
  }

  try {
    const upstream = await fetch(gasUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      redirect: 'follow'
    });

    const raw = await upstream.text();
    let result;
    try {
      result = JSON.parse(raw);
    } catch (error) {
      throw new Error('Google Apps Script mengembalikan respons yang bukan JSON.');
    }

    if (!upstream.ok) {
      return res.status(502).json({
        success: false,
        error: result.error || 'Google Apps Script tidak dapat memproses permintaan.'
      });
    }

    return res.status(200).json(result);
  } catch (error) {
    console.error('[SIPU GAS proxy]', error);
    return res.status(502).json({
      success: false,
      error: error.message || 'Gagal menghubungi backend Google Apps Script.'
    });
  }
};
