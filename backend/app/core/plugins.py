"""No-op optional plugin loader for Standalone Briefcase."""

from __future__ import annotations

from dataclasses import dataclass, field
from typing import Any, Callable, Dict, List, Optional


@dataclass(frozen=True)
class AppPlugin:
    app_id: str
    app_definition: Any = None
    api_prefixes: tuple[str, ...] = ()
    init_dbs: tuple[Callable[[], None], ...] = ()
    get_router: Optional[Callable[[], Any]] = None
    register_agent: Optional[Callable[[], None]] = None
    backup_db_paths: Dict[str, Any] = field(default_factory=dict)


def discover_app_plugins() -> List[AppPlugin]:
    return []


def get_app_plugin(app_id: str) -> Optional[AppPlugin]:
    return None
