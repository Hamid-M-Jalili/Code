# LLM Proxy Server

This is a simple proxy server that connects the frontend application with LM Studio running on your local machine. It acts as an intermediary between the web interface and the local language model.

## Features

- Forward requests from the frontend to LM Studio at `http://127.0.0.1:1234`
- Handle responses from the LLM and format them for display
- Basic error handling and logging
- CORS support for cross-origin requests

## Prerequisites

Before running this server, make sure you have:

1. LM Studio installed and running with Qwen3-Coder-30B-A3B model loaded
2. Node.js (version 14 or higher) installed on your system

## Setup Instructions

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   Create a `.env` file in the backend directory with the following content:
   ```
   PORT=3000
   LM_STUDIO_URL=http://127.0.0.1:1234
   ```

3. **Start the server**:
   ```bash
   npm start
   ```
   
   Or for development with auto-restart:
   ```bash
   npm run dev
   ```

## API Endpoints

- `GET /api/health` - Health check endpoint
- `GET /api/models` - Get available models from LM Studio  
- `POST /api/chat` - Send prompt to the LLM and get response

## Usage with Frontend

The frontend application (index.html) will make requests to this server at:
- `http://localhost:3000/api/chat` for chat interactions
- `http://localhost:3000/api/health` for health checks

Make sure both the backend and LM Studio are running before testing the full application.