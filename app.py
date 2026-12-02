import json
import os
from datetime import datetime, timezone
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path

MODE = os.environ['MODE']
STRICT = os.getenv('RD_STRICT', '1') == '1'
DATA = Path('/data')
DATA.mkdir(exist_ok=True)
LABEL = DATA / 'labels.json'
TOKENS = {'demo-rd': 'rd', 'demo-lab': 'lab', 'demo-it': 'it',
          'demo-production': 'production', 'demo-quality': 'quality'}
if MODE == 'prod' and not LABEL.exists():
    LABEL.write_text(json.dumps({'lot': 'LOT-001', 'label': 'VALIDATED'}))


class Handler(BaseHTTPRequestHandler):
    def role(self):
        return TOKENS.get(self.headers.get('Authorization', '').removeprefix('Bearer '), 'anonymous')

    def reply(self, status, body):
        event = {'time': datetime.now(timezone.utc).isoformat(),
                 'service': MODE, 'role': self.role(),
                 'method': self.command, 'path': self.path,
                 'status': status}
        with (DATA / 'audit.jsonl').open('a') as f:
            f.write(json.dumps(event) + '\n')
        payload = json.dumps(body).encode()
        self.send_response(status)
        self.send_header('Content-Type', 'application/json')
        self.send_header('Content-Length', str(len(payload)))
        self.end_headers()
        self.wfile.write(payload)

    def allowed(self, roles):
        role = self.role()
        if role == 'anonymous':
            self.reply(401, {'error': 'authentication required'})
            return False
        if role not in roles:
            self.reply(403, {'error': 'forbidden'})
            return False
        return True

    def do_GET(self):
        if self.path == '/health':
            return self.reply(200, {'service': MODE, 'status': 'up'})
        if MODE == 'rd' and self.path == '/rd':
            roles = {'rd'} if STRICT else {'rd', 'lab', 'it'}
            if self.allowed(roles):
                self.reply(200, {'study': 'STUDY-001', 'result': 'FICTIONAL-CONFIDENTIAL',
                                 'status': 'in_progress'})
        elif MODE == 'rd' and self.path == '/share':
            if self.allowed({'rd', 'lab'}):
                self.reply(200, {'study': 'STUDY-001',
                           'status': 'in_progress'})
        elif MODE == 'prod' and self.path == '/labels':
            if self.allowed({'quality', 'production'}):
                self.reply(200, json.loads(LABEL.read_text()))
        else:
            self.reply(404, {'error': 'not found'})

    def do_POST(self):
        if MODE != 'prod' or self.path != '/labels':
            return self.reply(404, {'error': 'not found'})
        if not self.allowed({'quality'}):
            return
        try:
            n = int(self.headers.get('Content-Length', '0'))
            if not 0 < n <= 1024:
                raise ValueError('size')
            label = json.loads(self.rfile.read(n))['label']
            if label not in ('VALIDATED', 'HOLD'):
                raise ValueError('label')
        except (ValueError, KeyError, TypeError):
            return self.reply(400, {'error': 'invalid label'})
        obj = {'lot': 'LOT-001', 'label': label}
        LABEL.write_text(json.dumps(obj))
        self.reply(200, obj)


HTTPServer(('0.0.0.0', 8080), Handler).serve_forever()
