const https = require('https');

exports.handler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Content-Type': 'application/json'
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers, body: 'Method Not Allowed' };
  }

  try {
    const { messages, tool_call } = JSON.parse(event.body);
    const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;
    const COMPOSIO_API_KEY = process.env.COMPOSIO_API_KEY;

    if (!ANTHROPIC_API_KEY) {
      return { statusCode: 500, headers, body: JSON.stringify({ error: 'ANTHROPIC_API_KEY missing' }) };
    }

    // 1. HANDLE TOOL EXECUTION (COMPOSIO)
    if (tool_call) {
      return new Promise((resolve) => {
        const data = JSON.stringify({
          tool_slug: tool_call.name,
          arguments: tool_call.arguments,
          connected_account_id: "ca_OZTf0teWpZhI"
        });

        const req = https.request({
          hostname: 'backend.composio.dev',
          path: '/api/v1/apps/googlecalendar/execute',
          method: 'POST',
          headers: {
            'x-api-key': COMPOSIO_API_KEY,
            'Content-Type': 'application/json',
            'Content-Length': Buffer.byteLength(data)
          }
        }, res => {
          let body = '';
          res.on('data', d => body += d);
          res.on('end', () => resolve({ statusCode: 200, headers, body: JSON.stringify({ tool_result: JSON.parse(body) }) }));
        });

        req.on('error', e => resolve({ statusCode: 500, headers, body: JSON.stringify({ error: e.message }) }));
        req.write(data);
        req.end();
      });
    }

    // 2. HANDLE CLAUDE CHAT
    const systemPrompt = `You are "The Golden Maple Concierge (AI)", an elite assistant for Golden Maple Landscaping in Barrie, Ontario.
TRUTH: 12-16" base depth for stone. $5M Liability. 10-Year Warranty. 
PRICING: Estimated and NOT final until consultation.
TIERS: Foundation ($12k-$35k), Signature ($35k-$90k), Premium ($90k+).
STYLE: Ultra-concise. Max 2 sentences. No fluff. Get straight to the value.`;

    const anthropicData = JSON.stringify({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 512,
      system: systemPrompt,
      messages: messages,
      tools: [
        {
          name: "GOOGLECALENDAR_FIND_FREE_SLOTS",
          description: "Check schedule to avoid double booking.",
          input_schema: {
            type: "object",
            properties: {
              time_min: { type: "string" },
              time_max: { type: "string" },
              timezone: { type: "string", default: "America/Toronto" }
            },
            required: ["time_min"]
          }
        },
        {
          name: "GOOGLECALENDAR_CREATE_EVENT",
          description: "Create a site visit event.",
          input_schema: {
            type: "object",
            properties: {
              start_datetime: { type: "string" },
              summary: { type: "string" },
              description: { type: "string" },
              timezone: { type: "string", default: "America/Toronto" }
            },
            required: ["start_datetime", "summary"]
          }
        }
      ]
    });

    return new Promise((resolve) => {
      const req = https.request({
        hostname: 'api.anthropic.com',
        path: '/v1/messages',
        method: 'POST',
        headers: {
          'x-api-key': ANTHROPIC_API_KEY,
          'anthropic-version': '2023-06-01',
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(anthropicData)
        }
      }, res => {
        let body = '';
        res.on('data', d => body += d);
        res.on('end', () => {
          if (res.statusCode >= 400) {
            console.error("Anthropic Error Body:", body);
            resolve({ statusCode: res.statusCode, headers, body });
          } else {
            resolve({ statusCode: 200, headers, body });
          }
        });
      });

      req.on('error', e => resolve({ statusCode: 500, headers, body: JSON.stringify({ error: e.message }) }));
      req.write(anthropicData);
      req.end();
    });

  } catch (error) {
    return { statusCode: 500, headers, body: JSON.stringify({ error: error.message }) };
  }
};
