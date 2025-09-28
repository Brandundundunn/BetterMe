require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');
const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

app.post('/chat', async (req, res) => {
  const apiKey = process.env.OPENAI_API_KEY;
  console.log('API Key from env:', apiKey ? '[REDACTED]' : 'Missing');
  const { userMessage } = req.body;
  console.log('Received /chat request');
  console.log('User message:', userMessage);

  try {
    const requestBody = {
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: userMessage }],
    };
    console.log('Request body to OpenAI:', requestBody);
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(requestBody),
    });

    console.log('OpenAI response status:', response.status);
    const data = await response.json();
    console.log('OpenAI response data:', data);

    if (!response.ok) {
      console.error('OpenAI API error response:', data);
      throw new Error('Error with OpenAI API request: ' + JSON.stringify(data));
    }

    res.json({ reply: data.choices[0].message.content });
  } catch (error) {
    console.error('Backend error:', error);
    res.status(500).json({ error: 'Unable to fetch response.' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
