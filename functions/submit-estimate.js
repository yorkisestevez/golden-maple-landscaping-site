// Global fetch is available in Node 18+ on Netlify
const GMAIL_CLIENT_ID = process.env.GMAIL_CLIENT_ID;
const GMAIL_CLIENT_SECRET = process.env.GMAIL_CLIENT_SECRET;
const GMAIL_REFRESH_TOKEN = process.env.GMAIL_REFRESH_TOKEN;
const TO_EMAIL = process.env.GMAIL_TO_EMAIL || 'yorkis@goldenmaplelandscaping.ca';

async function getAccessToken() {
  const params = new URLSearchParams();
  params.append('client_id', GMAIL_CLIENT_ID);
  params.append('client_secret', GMAIL_CLIENT_SECRET);
  params.append('refresh_token', GMAIL_REFRESH_TOKEN);
  params.append('grant_type', 'refresh_token');

  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    body: params
  });
  const data = await res.json();
  if (!data.access_token) {
    throw new Error('Failed to refresh Gmail token: ' + JSON.stringify(data));
  }
  return data.access_token;
}

async function sendEmail(accessToken, { subject, body }) {
  const utf8Subject = `=?utf-8?B?${Buffer.from(subject).toString('base64')}?=`;
  const messageParts = [
    `From: Golden Maple Website <goldenmaplelandscaping@gmail.com>`,
    `To: ${TO_EMAIL}`,
    `Subject: ${utf8Subject}`,
    'MIME-Version: 1.0',
    'Content-Type: text/html; charset=utf-8',
    'Content-Transfer-Encoding: 7bit',
    '',
    body
  ];
  const message = messageParts.join('\n');

  // The Gmail API requires a base64url encoded string
  const encodedEmail = Buffer.from(message)
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');

  const res = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      raw: encodedEmail
    })
  });

  const result = await res.json();
  return result;
}

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  try {
    const data = JSON.parse(event.body);
    const { name, email, project_details, estimate_range, stage } = data;

    console.log(`--- NEW LEAD [${stage || 'unknown'}] ---`);
    console.log(`Name: ${name}, Email: ${email}`);

    const isComplete = stage === 'completed';
    const subject = isComplete 
      ? `🔥 NEW CONSULTATION: ${name}`
      : `💎 PARTIAL LEAD: ${name}`;

    const htmlBody = `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #eee; padding: 20px;">
        <h2 style="color: #c5a059; border-bottom: 2px solid #c5a059; padding-bottom: 10px;">
          ${isComplete ? 'New Consultation Request' : 'New Lead (Started Form)'}
        </h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Stage:</strong> ${stage || 'N/A'}</p>
        ${estimate_range ? `<p><strong>Estimate Range:</strong> ${estimate_range}</p>` : ''}
        
        <h3 style="margin-top: 20px; color: #333;">Project Details:</h3>
        <pre style="background: #f4f4f4; padding: 15px; border-radius: 5px; white-space: pre-wrap;">
${JSON.stringify(project_details, null, 2)}
        </pre>
        <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;" />
        <p style="font-size: 12px; color: #999;">Sent from Golden Maple V3 Cost Estimator</p>
      </div>
    `;

    try {
      const token = await getAccessToken();
      await sendEmail(token, { subject, body: htmlBody });
      console.log('Gmail sent successfully.');
    } catch (emailErr) {
      console.error('Gmail send failed, falling back to log only:', emailErr.message);
    }

    return {
      statusCode: 200,
      body: JSON.stringify({ message: 'Success' })
    };
  } catch (error) {
    console.error('Error processing submission:', error);
    return { statusCode: 500, body: JSON.stringify({ error: error.message }) };
  }
};
