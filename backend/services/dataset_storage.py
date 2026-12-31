import json
import os
import time
import uuid
from pathlib import Path

from backend.auth import current_user
from backend.services.file_service import read_dataset

STORE = Path(os.getenv("UPLOAD_DIR", "uploads"))
TTL_SECONDS = int(os.getenv("DATASET_TTL_HOURS", "24")) * 3600


def _delete_expired():
    for path in STORE.glob("*"):
        if path.suffix in (".data", ".json") and time.time() - path.stat().st_mtime > TTL_SECONDS:
            path.unlink(missing_ok=True)


def save_dataset(dataset_id, filename, content):
    STORE.mkdir(parents=True, exist_ok=True)
    _delete_expired()
    (STORE / f"{dataset_id}.data").write_bytes(content)
    (STORE / f"{dataset_id}.json").write_text(json.dumps({"filename": filename, "owner": current_user.get()}))


def get_dataset(dataset_id):
    try:
        dataset_id = str(uuid.UUID(dataset_id))  # blocks paths like ../
    except ValueError:
        return None

    data = STORE / f"{dataset_id}.data"
    meta = STORE / f"{dataset_id}.json"
    if not (data.exists() and meta.exists()):
        return None
    if time.time() - data.stat().st_mtime > TTL_SECONDS:
        return None

    info = json.loads(meta.read_text())
    user = current_user.get()
    if not user or info.get("owner") != user:
        return None  # same 404 as a missing dataset

    filename = info["filename"]
    with data.open("rb") as file:
        return {"filename": filename, "data": read_dataset(file, filename)}
