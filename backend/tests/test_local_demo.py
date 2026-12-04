import os
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path


class LocalDemoTests(unittest.TestCase):
    def test_demo_runs_without_provider_credentials(self):
        backend = Path(__file__).resolve().parents[1]
        with tempfile.TemporaryDirectory() as temporary:
            environment = {
                **os.environ,
                "LUMINA_MODE": "demo",
                "OPENAI_API_KEY": "",
                "LUMINA_ADMIN_TOKEN": "demo-test-token",
                "LUMINA_UPLOAD_DIR": str(Path(temporary) / "uploads"),
                "LUMINA_CHROMA_DIR": str(Path(temporary) / "chroma"),
                "ANONYMIZED_TELEMETRY": "False",
            }
            for _ in range(2):
                subprocess.run([sys.executable, "seed_demo.py"], cwd=backend, env=environment,
                               check=True, capture_output=True, text=True)
            check = """
import json
from fastapi.testclient import TestClient
from app.main import app

with TestClient(app) as client:
    assert client.get('/').json()['settings']['mode'] == 'demo'
    session = client.post('/api/chat/session').json()['session_id']
    response = client.post('/api/chat/stream', json={
        'message': 'How should I plan temple visits in Kyoto?', 'session_id': session,
    })
    assert response.status_code == 200, response.text
    events = [json.loads(line[6:]) for line in response.text.splitlines() if line.startswith('data: ')]
    sources = next(event['data'] for event in events if event['type'] == 'sources')
    answer = next(event['data'] for event in events if event['type'] == 'token')
    assert 'Group temple visits by neighborhood' in answer, answer
    assert sources[0]['source'] == 'destination-guide.csv', sources
    assert 'Kyoto' in sources[0]['content'], sources
    assert events[-1] == {'type': 'done'}, events
    missing = client.post('/api/chat', json={
        'message': 'What are the opening hours of the aquarium?', 'session_id': session,
    }).json()
    assert not missing['sources'] and 'do not contain' in missing['answer'], missing
"""
            response = subprocess.run([sys.executable, "-c", check], cwd=backend, env=environment,
                                      capture_output=True, text=True, timeout=30)
            self.assertEqual(response.returncode, 0, response.stderr)
