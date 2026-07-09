// DOM elements
const promptInput = document.getElementById('prompt-input');
const generateBtn = document.getElementById('generate-btn');
const responseOutput = document.getElementById('response-output');

// Sample responses for demonstration purposes
const sampleResponses = [
    "This is a demo response showing how local LLMs can process your prompts. In a real implementation, this would connect to an actual language model running on your AMD device.",
    "The system is designed to leverage your AMD GPU for efficient processing of large language models. With proper optimization, you can achieve impressive performance even on mid-range hardware.",
    "Local execution provides privacy benefits and eliminates reliance on internet connectivity. Your data never leaves your machine when using local LLMs.",
    "AMD's ROCm platform enables seamless integration with popular open-source LLM frameworks like llama.cpp and transformers, making it easy to deploy models locally.",
    "The implementation is optimized for AMD GPUs, taking advantage of their compute capabilities through efficient memory management and parallel processing."
];

// Function to generate a response
function generateResponse() {
    const prompt = promptInput.value.trim();
    
    if (!prompt) {
        responseOutput.innerHTML = '<p>Please enter a prompt to get a response.</p>';
        return;
    }
    
    // Show loading state
    responseOutput.innerHTML = '<p>Thinking...</p>';
    
    // Simulate processing time
    setTimeout(() => {
        // Select a random sample response
        const randomResponse = sampleResponses[Math.floor(Math.random() * sampleResponses.length)];
        responseOutput.innerHTML = `<p><strong>Prompt:</strong> ${prompt}</p><p><strong>Response:</strong> ${randomResponse}</p>`;
    }, 1500);
}

// Event listeners
generateBtn.addEventListener('click', generateResponse);

// Allow Enter key to submit (but not Shift+Enter)
promptInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        generateResponse();
    }
});

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    console.log('Local LLMs on AMD website loaded successfully');
    
    // Add smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});