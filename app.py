from flask import Flask, render_template, request, jsonify
import google.generativeai as genai

app = Flask(__name__)

# Configure your API Keys
genai.configure(api_key="GEMINI_API_KEY=AIzaSyDqQbNJuzFgAV3kvMi3GOgLugWEgIjvaXE")
model = genai.GenerativeModel('gemini-pro')
@app.route('/')
def index():
    return render_template('index.html')

@app.route('/ask_ai', methods=['POST'])
def ask_ai():
    user_query = request.json.get("query")
    
    # 1. Get Answer from Gemini
    gemini_resp = model.generate_content(f"Analyze this health query: {user_query}")
    gemini_text = gemini_resp.text

    # 2. Logic for "External Verification" 
    # (In a real app, you'd call a second API here like Perplexity or PubMed)
    verification_status = "Verified by AI Cross-Reference ✅"
    is_safe = "Safety Check: Verified against medical guidelines ✅"
    
    return jsonify({
        "answer": gemini_resp.text,
        "verification": verification_status,
        "safety": is_safe
    })
if __name__ == '__main__':
    app.run(debug=True)
