# Local AI Website with LM Studio Integration

This repository demonstrates a proof-of-concept website that integrates with local language models using LM Studio. The application allows users to interact with powerful LLMs like Qwen3-Coder-30B-A3B directly on their AMD hardware without requiring internet connectivity.

## Features

- **Local LLM Processing**: All AI processing happens locally on your machine
- **AMD GPU Optimization**: Leverages ROCm platform for efficient computation
- **Privacy Focused**: Your data never leaves your device
- **Responsive UI**: Clean, modern interface for interacting with the models
- **Easy Setup**: Simple installation and configuration process

## Architecture

```
[Web Browser] ↔ [Node.js API Server] ↔ [LM Studio with Qwen3-Coder-30B-A3B]
```

The frontend (HTML/CSS/JS) communicates with a Node.js backend server that acts as a proxy to LM Studio, which runs the actual language model.

## Prerequisites

1. **LM Studio** installed and running with Qwen3-Coder-30B-A3B model
2. **Node.js** (version 14 or higher) for the API server
3. AMD GPU with ROCm support (for optimal performance)

## Setup Instructions

### 1. Backend Server Setup
```bash
cd backend
npm install
```

Create a `.env` file by copying the example:
```bash
cp .env.example .env
# Edit .env to set your LM Studio endpoint if different from default
```

Start the server:
```bash
npm start
```

### 2. Frontend Usage
Open `index.html` in any modern web browser and enter prompts to interact with your local LLM.

## Security Considerations

This repository is safe for public publishing because:

1. All environment-specific configuration (like LM Studio endpoints) are excluded via `.gitignore`
2. The `.env.example` file shows the structure without exposing real values
3. No personal or sensitive data is included in the codebase
4. Configuration files that contain actual paths/credentials will be ignored by git

## Contributing

This project serves as a proof of concept for local LLM integration with AMD hardware. Feel free to fork and improve upon it!

## License

MIT License - see LICENSE file for details.

## Acknowledgements

- LM Studio for providing easy local LLM deployment
- Qwen3-Coder-30B-A3B model by Tongyi Lab
- ROCm platform for AMD GPU acceleration