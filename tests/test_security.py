import time
from types import SimpleNamespace

import jwt
import pytest
from cryptography.hazmat.primitives.asymmetric import ec
from fastapi.testclient import TestClient

from backend import auth, security
from backend.main import app
from backend.services import dataset_storage

client = TestClient(app)
private_key = ec.generate_private_key(ec.SECP256R1())
URL = "https://test.supabase.co"


def headers(user="alice", expires=60):
    token = jwt.encode(
        {"sub": user, "aud": "authenticated", "iss": f"{URL}/auth/v1",
         "exp": int(time.time()) + expires},
        private_key, algorithm="ES256",
    )
    return {"Authorization": f"Bearer {token}"}


KEY = headers()


@pytest.fixture(autouse=True)
def setup(monkeypatch, tmp_path):
    monkeypatch.setenv("SUPABASE_URL", URL)
    public = SimpleNamespace(key=private_key.public_key())
    monkeypatch.setattr(
        auth, "_jwks_client",
        lambda url: SimpleNamespace(get_signing_key_from_jwt=lambda t: public),
    )
    monkeypatch.setattr(dataset_storage, "STORE", tmp_path)
    security._hits.clear()


def upload(data=b"a,b\n1,2\n", headers=KEY):
    return client.post("/upload/", files={"file": ("t.csv", data)}, headers=headers)


def test_needs_sign_in():
    assert upload(headers={}).status_code == 401
    assert upload(headers=headers(expires=-10)).status_code == 401


def test_other_user_cannot_read():
    dataset_id = upload().json()["dataset_id"]
    for path in ("dataset", "analysis", "charts", "insights"):
        r = client.get(f"/{path}/{dataset_id}", headers=headers("bob"))
        assert r.status_code == 404
    r = client.post(f"/chat/{dataset_id}", json={"question": "total"}, headers=headers("bob"))
    assert r.status_code == 404


def test_saved_to_disk(tmp_path):
    dataset_id = upload().json()["dataset_id"]
    assert (tmp_path / f"{dataset_id}.data").exists()
    assert client.get(f"/dataset/{dataset_id}", headers=KEY).json()["total_rows"] == 1


def test_too_large(monkeypatch):
    monkeypatch.setattr(security, "MAX_UPLOAD_BYTES", 50)
    assert upload().status_code == 413


def test_rate_limit():
    codes = [upload().status_code for _ in range(6)]
    assert codes == [200] * 5 + [429]


def test_expired(monkeypatch):
    dataset_id = upload().json()["dataset_id"]
    monkeypatch.setattr(dataset_storage, "TTL_SECONDS", -1)
    assert client.get(f"/dataset/{dataset_id}", headers=KEY).status_code == 404
