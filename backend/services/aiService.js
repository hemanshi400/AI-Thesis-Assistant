const axios = require('axios');

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const API_KEY = process.env.GROQ_API_KEY;

if (!API_KEY) {
  console.warn('Warning: GROQ_API_KEY is not defined. Please set it in .env');
}

exports.generateText = async (prompt) => {
  if (!API_KEY) {
    throw new Error('Missing GROQ_API_KEY. Set it in the backend .env file.');
  }

  const payload = {
    model: 'llama3-70b-8192',
    messages: [
      {
        role: 'system',
        content: 'You are a professional academic assistant. Produce clear, formal academic text without inventing citations.'
      },
      {
        role: 'user',
        content: prompt
      }
    ],
    temperature: 0.2,
    max_tokens: 1200
  };

  const response = await axios.post(GROQ_API_URL, payload, {
    headers: {
      Authorization: `Bearer ${API_KEY}`,
      'Content-Type': 'application/json'
    }
  });

  const choice = response.data?.choices?.[0]?.message;
  return choice?.content?.trim() || '';
};
