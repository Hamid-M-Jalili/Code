// DOM elements
const promptInput = document.getElementById('prompt-input');
const generateBtn = document.getElementById('generate-btn');
const responseOutput = document.getElementById('response-output');

// Function to generate a response by calling the backend API
async function generateResponse() {
    const prompt = promptInput.value.trim();
    
    if (!prompt) {
        responseOutput.innerHTML = '<p>Please enter a prompt to get a response.</p>';
        return;
    }
    
    // Show loading state
    responseOutput.innerHTML = '<p>Thinking...</p>';
    
    try {
        // Call our backend API instead of using sample responses
        const response = await fetch('http://localhost:8080/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ prompt: prompt })
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Display the actual response from LM Studio
        responseOutput.innerHTML = `<p><strong>Prompt:</strong> ${prompt}</p><p><strong>Response:</strong> ${data.response}</p>`;
    } catch (error) {
        console.error('Error generating response:', error);
        responseOutput.innerHTML = `<p>Error: Failed to get response from LLM. Make sure LM Studio is running.</p><p>Error details: ${error.message}</p>`;
    }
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