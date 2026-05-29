"""BASA Retreat Center API tests."""
import os
import pytest
import requests

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', 'https://basa-intro.preview.emergentagent.com').rstrip('/')
API = f"{BASE_URL}/api"


@pytest.fixture
def client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# Root health
def test_root(client):
    r = client.get(f"{API}/")
    assert r.status_code == 200
    data = r.json()
    assert data.get("message")
    assert data.get("status") == "ok"


# Booking valid create + persistence verification
def test_create_booking_and_persist(client):
    payload = {
        "name": "TEST_User",
        "email": "test_user@example.com",
        "phone": "+919999999999",
        "group_type": "team",
        "participants": 12,
        "check_in": "2026-03-01",
        "check_out": "2026-03-03",
        "program_type": "retreat",
        "requirements": "AV setup",
        "food_preferences": "Veg",
        "notes": "TEST notes"
    }
    r = client.post(f"{API}/bookings", json=payload)
    assert r.status_code == 201, r.text
    data = r.json()
    assert data["name"] == payload["name"]
    assert data["email"] == payload["email"]
    assert data["participants"] == 12
    assert "id" in data and isinstance(data["id"], str)
    assert data.get("status") == "new"
    created_id = data["id"]

    # GET listing and confirm presence (newest first)
    rl = client.get(f"{API}/bookings")
    assert rl.status_code == 200
    items = rl.json()
    assert isinstance(items, list)
    assert any(it.get("id") == created_id for it in items)
    # newest first
    if len(items) >= 2:
        assert items[0]["created_at"] >= items[-1]["created_at"]


# Invalid email -> 422
def test_invalid_email(client):
    payload = {
        "name": "TEST_Bad",
        "email": "not-an-email",
        "phone": "1234567",
        "group_type": "team",
        "participants": 5,
        "check_in": "2026-03-01",
        "check_out": "2026-03-02"
    }
    r = client.post(f"{API}/bookings", json=payload)
    assert r.status_code == 422


# Missing required field -> 422
def test_missing_required(client):
    payload = {
        "email": "x@y.com",
        "phone": "12345",
        "group_type": "team",
        "participants": 5,
        "check_in": "2026-03-01",
        "check_out": "2026-03-02"
    }
    r = client.post(f"{API}/bookings", json=payload)
    assert r.status_code == 422


# Participants out of range
def test_participants_validation(client):
    payload = {
        "name": "TEST_X",
        "email": "x@y.com",
        "phone": "12345",
        "group_type": "team",
        "participants": 0,
        "check_in": "2026-03-01",
        "check_out": "2026-03-02"
    }
    r = client.post(f"{API}/bookings", json=payload)
    assert r.status_code == 422
