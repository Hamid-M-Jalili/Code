const express = require('express');
const cors = require('cors');
require('dotenv').config();
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8080;
const LM_STUDIO_URL = process.env.LM_STUDIO_URL || 'http://127.0.0.1:1234';

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({ 
    status: 'OK',
    message: 'LLM Proxy Server is running',
    timestamp: new Date().toISOString()
  });
});

// Get available models from LM Studio
app.get('/api/models', async (req, res) => {
  try {
    const response = await fetch(`${LM_STUDIO_URL}/v1/models`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Error fetching models:', error);
    res.status(500).json({ 
      error: 'Failed to fetch models from LM Studio',
      message: error.message 
    });
  }
});

// Chat endpoint - send prompt to LM Studio and return response
app.post('/api/chat', async (req, res) => {
  try {
    const { prompt } = req.body;
    
    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    // Prepare the request to LM Studio
    const lmStudioRequest = {
      model: "Qwen3-Coder-30B-A3B",  // Specify your model name
      prompt: prompt,
      temperature: 0.7,
      max_tokens: 1024,
      stream: false
    };

    console.log('Sending request to LM Studio:', lmStudioRequest);

    const response = await fetch(`${LM_STUDIO_URL}/v1/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(lmStudioRequest)
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    
    // Extract the response text
    let responseText = '';
    if (data.choices && data.choices[0]) {
      responseText = data.choices[0].text || '';
    }
    
    console.log('Response from LM Studio:', responseText);
    
    res.json({
      response: responseText,
      prompt: prompt
    });

  } catch (error) {
    console.error('Error in chat endpoint:', error);
    res.status(500).json({ 
      error: 'Failed to get response from LM Studio',
      message: error.message 
    });
  }
});

// Serve static files from root directory (for frontend)
app.use(express.static(path.join(__dirname, '..')));

// Start the server - bind to all interfaces for better compatibility
app.listen(PORT, '0.0.0.0', () => {
  console.log(`LLM Proxy Server is running on http://localhost:${PORT}`);
  console.log(`Server also accessible at http://127.0.0.1:${PORT}`);
});

module.exports = app;