# Local LLMs on AMD

A web interface demonstrating how large language models can be run locally on AMD-powered devices, leveraging AMD's GPU acceleration through ROCm support.

## Project Overview

This project showcases a responsive web interface for running Large Language Models (LLMs) locally on AMD hardware. It demonstrates the concept of local AI processing with privacy benefits and reduced dependency on cloud services.

The implementation specifically focuses on AMD GPU optimization using the ROCm platform, making it possible to run powerful language models directly on your AMD-powered device.

## Features

- **AMD Optimization**: Designed to leverage AMD GPU capabilities through ROCm support
- **Privacy Focused**: All processing happens locally on your device
- **Responsive Design**: Works well across different screen sizes
- **Demo Interface**: Interactive demo showing how LLM interaction would work
- **Modern UI**: Clean, professional design with smooth animations and transitions

## Project Structure

```
.
├── index.html          # Main HTML structure
├── styles.css          # CSS styling and responsive design
└── script.js           # JavaScript functionality
```

## Technologies Used

- **HTML5**: Semantic markup for content structure
- **CSS3**: Styling with flexbox, gradients, animations, and responsive design
- **JavaScript ES6**: Interactive elements and DOM manipulation
- **ROCm Platform**: AMD's open-source software stack for GPU computing

## How It Works

1. Users enter prompts in the demo interface
2. The application simulates processing time (in a real implementation this would connect to an actual LLM)
3. Sample responses are displayed based on the prompt entered
4. Navigation allows users to explore different sections about local LLMs, supported models, and AMD optimization

## Local Setup

To run this project locally:

1. Clone or download the repository
2. Open `index.html` in any modern web browser
3. The page will work without any additional setup since it's a static HTML/CSS/JS implementation

> Note: This is a frontend demonstration only. A real implementation would connect to actual local LLMs running on your AMD device using frameworks like llama.cpp or similar.

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 10+
- Edge 16+

## Contributing

This project serves as a demonstration interface for the concept of running LLMs locally. For actual implementation, you would need to integrate with local LLM frameworks and AMD's ROCm platform.

## License

MIT License - see LICENSE file for details

## Author

Local LLMs on AMD Project Team