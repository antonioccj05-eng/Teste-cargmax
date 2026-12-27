#!/usr/bin/env python3
"""
CargaMax v5 — Servidor Local & Backup (Python 3)
Serve os arquivos estáticos (index.html, style.css, app.js) e fornece
um endpoint opcional para backup local do histórico em JSON.
"""

import http.server
import socketserver
import json
import os
from datetime import datetime

PORT = 8000
BACKUP_FILE = "cargamax_backup.json"


class CargaMaxHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # Evita cache agressivo durante o desenvolvimento local
        self.send_header("Cache-Control", "no-store, must-revalidate")
        super().end_headers()

    def do_POST(self):
        if self.path == "/api/backup":
            try:
                content_length = int(self.headers.get("Content-Length", 0))
                raw_body = self.rfile.read(content_length)
                data = json.loads(raw_body.decode("utf-8"))

                payload = {
                    "saved_at": datetime.now().isoformat(),
                    "data": data,
                }
                with open(BACKUP_FILE, "w", encoding="utf-8") as f:
                    json.dump(payload, f, ensure_ascii=False, indent=2)

                self._send_json(200, {"status": "ok", "file": BACKUP_FILE})
            except Exception as exc:
                self._send_json(400, {"status": "error", "message": str(exc)})
            return

        self._send_json(404, {"status": "error", "message": "Rota não encontrada"})

    def do_GET(self):
        if self.path == "/api/backup":
            if os.path.exists(BACKUP_FILE):
                with open(BACKUP_FILE, "r", encoding="utf-8") as f:
                    payload = json.load(f)
                self._send_json(200, payload)
            else:
                self._send_json(404, {"status": "empty", "message": "Nenhum backup encontrado"})
            return

        return super().do_GET()

    def _send_json(self, code, obj):
        body = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


if __name__ == "__main__":
    os.chdir(os.path.dirname(os.path.abspath(__file__)) or ".")
    with socketserver.TCPServer(("", PORT), CargaMaxHandler) as httpd:
        print(f"CargaMax rodando em http://localhost:{PORT}")
        print("Pressione Ctrl+C para encerrar.")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServidor encerrado.")
