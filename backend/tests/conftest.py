"""Pytest isolation fixture for Standalone Briefcase tests."""

from __future__ import annotations

import os
from pathlib import Path
import sys

os.environ.setdefault("BRIEFCASE_STANDALONE", "1")
os.environ.setdefault("CREDENZA_APP_SCOPE", "briefcase")
os.environ.setdefault("CREDENZA_TESTING", "1")

BACKEND_DIR = Path(__file__).resolve().parent.parent
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

import pytest

from app.core import database, runtime_scope


@pytest.fixture(autouse=True)
def _isolate_briefcase_db(tmp_path: Path, monkeypatch: pytest.MonkeyPatch):
    db_file = tmp_path / "briefcase_test.db"
    monkeypatch.setenv("BRIEFCASE_STANDALONE", "1")
    monkeypatch.setenv("CREDENZA_APP_SCOPE", "briefcase")
    monkeypatch.setenv("CREDENZA_TESTING", "1")
    monkeypatch.setenv("BRIEFCASE_DB_PATH", str(db_file))
    monkeypatch.setattr(database, "DB_PATH", db_file)
    runtime_scope.set_app_scope_override(None)
    database.init_db()
    yield
    runtime_scope.set_app_scope_override(None)
