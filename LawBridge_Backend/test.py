import google.generativeai as genai
import os

# 1. Setup your API Key
# It's best to use an environment variable, but you can paste it here for a quick test
API_KEY = "AIzaSyCD21jzblDHD98SHyF74cA_1R7CdtrdegM" 
genai.configure(api_key=API_KEY)

try:
    # 2. Try to list models (a simple check that requires a valid key)
    models = genai.list_models()
    print("✅ Success! Your API key is working.")
    print("Available Gemini models:")
    for m in models:
        if 'generateContent' in m.supported_generation_methods:
            print(f"- {m.name}")
            
except Exception as e:
    print("❌ Failed! The API key is likely invalid or restricted.")
    print(f"Error details: {e}")