"""v1 ships with the judge off: with no key and no opt-in, the review band goes to a human."""

from __future__ import annotations

import json
from pathlib import Path

import pytest
from typer.testing import CliRunner

from sieve.cli.app import app
from sieve.config import Settings, settings

TOOLS_27 = Path(__file__).resolve().parents[2] / "fixtures" / "tools" / "sample-27.json"


def test_the_judge_is_off_unless_asked_for(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.delenv("SIEVE_JUDGE_ENABLED", raising=False)
    assert Settings(_env_file=None).judge_enabled is False


def test_a_keyless_cli_run_sends_the_band_to_a_human(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setattr(settings, "judge_enabled", False)
    monkeypatch.setattr(settings, "anthropic_api_key", None)
    result = CliRunner().invoke(
        app, ["triage", str(TOOLS_27), "--format", "json", "--fail-on", "never"]
    )
    assert result.exit_code == 0, result.output
    results = [finding["result"] for finding in json.loads(result.stdout)]
    assert any(r["verdict"] == "needs_review" for r in results)
    assert not any(r["stage"] == "judge" for r in results)


def test_an_api_key_alone_never_turns_the_judge_on(monkeypatch: pytest.MonkeyPatch) -> None:
    """A key in the shell must not send tool text to a paid model nobody asked for."""
    monkeypatch.setattr(settings, "judge_enabled", False)
    monkeypatch.setattr(settings, "anthropic_api_key", "not-a-real-key")
    monkeypatch.setattr("sieve.cli.app.get_judge", lambda: pytest.fail("judge was requested"))
    result = CliRunner().invoke(
        app, ["triage", str(TOOLS_27), "--format", "json", "--fail-on", "never"]
    )
    assert result.exit_code == 0, result.output
