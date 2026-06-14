from dotenv import load_dotenv; load_dotenv()
import os, httpx

key = os.getenv("GEMINI_API_KEY")
print(f"Gemini key loaded: {bool(key)} ({key[:15]}...)")

url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent"
body = {"contents": [{"parts": [{"text": "Say ola in Portuguese"}]}]}
r = httpx.post(url, headers={"Content-Type": "application/json", "X-goog-api-key": key}, json=body, timeout=30)
print(f"Gemini status: {r.status_code}")
if r.status_code == 200:
    data = r.json()
    text = data["candidates"][0]["content"]["parts"][0]["text"]
    print(f"Gemini response: {text}")
else:
    print(f"Error: {r.text[:200]}")

maps_key = os.getenv("GOOGLE_MAPS_API_KEY")
print(f"Maps key loaded: {bool(maps_key)} ({maps_key[:15]}...)")
r2 = httpx.get(f"https://maps.googleapis.com/maps/api/place/textsearch/json?query=industria+Campinas&key={maps_key}", timeout=10)
d2 = r2.json()
print(f"Maps status: {d2.get('status')} - results: {len(d2.get('results', []))}")
if d2.get("results"):
    print(f"First result: {d2['results'][0]['name']}")
