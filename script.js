const micBtn = document.getElementById('micBtn');
const display = document.getElementById('chatDisplay');

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();

micBtn.onclick = () => {
    recognition.start();
    micBtn.style.background = "#ef4444"; // Red when listening
};

recognition.onresult = async (event) => {
    const transcript = event.results[0][0].transcript;
    display.innerHTML += `<p class='user-text'>User: ${transcript}</p>`;
    
    // Send to Python Backend
    const response = await fetch('/ask_ai', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({query: transcript})
    });
    
    const data = await response.json();
    display.innerHTML += `<p class='bot-text'>AI: ${data.answer}</p>`;
    display.innerHTML += `<small>${data.verification}</small>`;
    
    // Voice Synthesis (AI talks back)
    const speech = new SpeechSynthesisUtterance(data.answer);
    window.speechSynthesis.speak(speech);
    micBtn.style.background = "#38bdf8";
};
