"""CSA Intelligence Hub — Full Integration Test"""
import httpx
import json

client = httpx.Client(timeout=30, base_url="http://localhost:8000")

print("=== CSA Intelligence Hub — Integration Test ===")
print()

# 1. Health
r = client.get("/api/health")
assert r.status_code == 200
print(f"[OK] Health: {r.json()['status']}")

# 2. Dashboard
r = client.get("/api/dashboard")
dash = r.json()
assert dash["total_companies"] >= 5
print(f"[OK] Dashboard: {dash['total_companies']} companies, {dash['qualified']} qualified, {dash['ready_to_contact']} ready")

# 3. Companies list
r = client.get("/api/companies")
companies = r.json()
assert len(companies) >= 5
print(f"[OK] Companies list: {len(companies)} found")

# 4. Company detail
first = companies[0]
r = client.get(f"/api/companies/{first['id']}")
detail = r.json()
assert detail["name"] == first["name"]
print(f"[OK] Company detail: {detail['name']}")

# 5. Analyze DISCOVERED company
discovered = [c for c in companies if c["status"] == "DISCOVERED"]
if discovered:
    r = client.post(f"/api/companies/{discovered[0]['id']}/analyze")
    result = r.json()
    assert result["status"] == "completed"
    assert "scores" in result
    print(f"[OK] Analyze: completed, classification={result['scores']['classification']}")

# 6. Pipeline
r = client.get("/api/pipeline")
pipe = r.json()
total = sum(len(v) for v in pipe["columns"].values())
assert total >= 5
print(f"[OK] Pipeline: {total} companies in {len(pipe['columns'])} columns")

# 7. Follow-up
r = client.get("/api/follow-up")
follow = r.json()
print(f"[OK] Follow-up: {len(follow)} items pending")

# 8. Messages
scored = [c for c in companies if c.get("classification")]
if scored:
    r = client.post(f"/api/companies/{scored[0]['id']}/messages")
    msgs = r.json()
    assert msgs["whatsapp"] and msgs["linkedin"] and msgs["email"]
    print(f"[OK] Messages: WhatsApp, LinkedIn, Email all generated")

# 9. Status update
if discovered:
    r = client.patch(f"/api/companies/{discovered[0]['id']}/status", json={"status": "ANALYZED"})
    assert r.json()["status"] == "ANALYZED"
    print(f"[OK] Status update: DISCOVERED -> ANALYZED")

# 10. Scout
r = client.post("/api/scout", json={"city": "Campinas", "segment": "Tecnologia B2B"})
scout_result = r.json()
assert scout_result["companies_found"] > 0
print(f"[OK] Scout: found {scout_result['companies_found']} companies in Campinas")

print()
print("=== ALL INTEGRATION TESTS PASSED ===")
