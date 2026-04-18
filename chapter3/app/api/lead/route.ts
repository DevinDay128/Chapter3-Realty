import { NextResponse } from 'next/server';

// This route accepts POST from the contact form and forwards to your CRM.
// Set the relevant env vars on Vercel:
//   CINC_WEBHOOK_URL       — CINC inbound lead webhook (from CINC support or Zapier)
//   LEAD_NOTIFICATION_EMAIL — fallback email address for notifications
//   LEAD_EMAIL_SERVICE_URL  — optional: Resend, Postmark, SendGrid, etc.

interface Lead {
  source?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  interest?: string;
  notes?: string;
  address?: string;
  city?: string;
  zip?: string;
  propertyType?: string;
  beds?: string;
  baths?: string;
  timeline?: string;
  rented?: string;
  consent?: string;
}

export const runtime = 'edge';

export async function POST(req: Request) {
  let body: Lead;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  // Basic validation
  if (!body.email || !body.firstName || !body.lastName) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  }
  if (body.consent !== 'on' && body.consent !== 'true') {
    return NextResponse.json({ error: 'Consent required' }, { status: 400 });
  }

  // 1) Forward to CINC webhook if configured
  const cincUrl = process.env.CINC_WEBHOOK_URL;
  if (cincUrl) {
    try {
      const cincPayload = {
        first_name: body.firstName,
        last_name: body.lastName,
        email: body.email,
        phone: body.phone,
        source: `chapter3realty.com/${body.source || 'contact'}`,
        notes: [
          body.interest && `Interest: ${body.interest}`,
          body.address && `Property: ${body.address}, ${body.city || ''} ${body.zip || ''}`,
          body.propertyType && `Type: ${body.propertyType}`,
          body.beds && `${body.beds} bed / ${body.baths || '?'} bath`,
          body.timeline && `Timeline: ${body.timeline}`,
          body.rented && `Status: ${body.rented}`,
          body.notes,
        ]
          .filter(Boolean)
          .join('\n'),
      };
      await fetch(cincUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cincPayload),
      });
    } catch (err) {
      console.error('CINC webhook error', err);
      // Don't fail the request — we still want the email notification path
    }
  }

  // 2) Send email notification if configured
  const notifyEmail = process.env.LEAD_NOTIFICATION_EMAIL;
  const emailServiceUrl = process.env.LEAD_EMAIL_SERVICE_URL;
  if (notifyEmail && emailServiceUrl) {
    try {
      await fetch(emailServiceUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${process.env.LEAD_EMAIL_SERVICE_KEY || ''}`,
        },
        body: JSON.stringify({
          to: notifyEmail,
          subject: `New ${body.source || 'contact'} lead: ${body.firstName} ${body.lastName}`,
          text: Object.entries(body)
            .map(([k, v]) => `${k}: ${v}`)
            .join('\n'),
        }),
      });
    } catch (err) {
      console.error('Email notification error', err);
    }
  }

  // 3) If nothing configured, at least log it so you can see inbound during testing
  if (!cincUrl && !notifyEmail) {
    console.log('LEAD RECEIVED (no integrations configured):', body);
  }

  return NextResponse.json({ success: true });
}
