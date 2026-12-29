// Demo requests from the /revenue-os page. Emails the request to the office inbox.
const DEMO_RECIPIENT = 'office@jzsmartmedia.com';

const LIMITS = {
  name: 120, business: 160, phone: 40, email: 200, industry: 60, market: 160, message: 2000,
};

const LABELS = {
  name: 'Name', business: 'Company', phone: 'Phone', email: 'Email',
  industry: 'Industry', market: 'Primary market', message: 'Message',
};

const fail = (error, status) => Response.json({ error }, { status });

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return fail('Invalid request.', 400);
  }
  if (!body || typeof body !== 'object') return fail('Invalid request.', 400);

  // Honeypot: people never see this field, so only bots fill it in.
  if (body.website) return Response.json({ success: true });

  const lead = {};
  for (const [field, max] of Object.entries(LIMITS)) {
    lead[field] = typeof body[field] === 'string' ? body[field].trim().slice(0, max) : '';
  }

  if (!lead.name || !lead.phone || !lead.email || !lead.industry) {
    return fail('Please fill in your name, phone, email and industry.', 400);
  }
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(lead.email)) {
    return fail('Please enter a valid email address.', 400);
  }
  if (lead.phone.replace(/\D/g, '').length < 7) {
    return fail('Please enter a valid phone number.', 400);
  }

  const notSent = 'We could not send your request. Please try again or call (352) 755-6501.';
  if (!process.env.RESEND_API_KEY) {
    console.error('Demo request not sent: RESEND_API_KEY is not configured');
    return fail(notSent, 503);
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'JZ Smart Media App <demo@jzsmartmedia.com>',
        to: [DEMO_RECIPIENT],
        reply_to: lead.email,
        subject: `App demo request: ${lead.name.replace(/\s+/g, ' ')}`,
        text: [
          'New demo request from jzsmartmedia.com/revenue-os',
          '',
          ...Object.entries(LABELS)
            .filter(([field]) => lead[field])
            .map(([field, label]) => `${label}: ${lead[field]}`),
        ].join('\n'),
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) {
      console.error('Demo request email failed:', res.status, await res.text());
      return fail(notSent, 502);
    }
  } catch (err) {
    console.error('Demo request email failed:', err.message);
    return fail(notSent, 502);
  }

  return Response.json({ success: true });
}
