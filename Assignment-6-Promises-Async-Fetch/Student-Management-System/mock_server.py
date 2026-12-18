"""
Mock REST API for the Student Management System.

Run:   python mock_server.py
Open:  http://localhost:3000          (the web page)
API:   http://localhost:3000/students (GET, POST, PUT, DELETE)

Data is stored in db.json next to this file.
"""
import json
import os
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

PORT = 3000
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_FILE = os.path.join(BASE_DIR, "db.json")


def load_db():
    with open(DB_FILE, "r", encoding="utf-8") as f:
        return json.load(f)


def save_db(data):
    with open(DB_FILE, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2)


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=BASE_DIR, **kwargs)

    # ---------- helpers ----------
    def send_json(self, status, payload):
        body = json.dumps(payload, indent=2).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def read_body(self):
        length = int(self.headers.get("Content-Length", 0))
        raw = self.rfile.read(length) if length else b"{}"
        try:
            return json.loads(raw or b"{}")
        except json.JSONDecodeError:
            return None

    def student_id(self):
        parts = self.path.split("?")[0].strip("/").split("/")
        if parts[0] != "students":
            return False, None
        return True, (parts[1] if len(parts) > 1 else None)

    # ---------- CORS pre-flight ----------
    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()

    # ---------- GET ----------
    def do_GET(self):
        is_api, sid = self.student_id()
        if not is_api:
            return super().do_GET()  # serve index.html, style.css, script.js
        students = load_db()["students"]
        if sid is None:
            return self.send_json(200, students)
        for s in students:
            if s["id"] == sid:
                return self.send_json(200, s)
        self.send_json(404, {"error": "Student not found"})

    # ---------- POST ----------
    def do_POST(self):
        is_api, sid = self.student_id()
        if not is_api or sid is not None:
            return self.send_json(404, {"error": "Not found"})
        data = self.read_body()
        if data is None:
            return self.send_json(400, {"error": "Invalid JSON"})
        db = load_db()
        next_id = max([int(s["id"]) for s in db["students"]] + [0]) + 1
        student = {"id": str(next_id), **{k: data.get(k) for k in ("name", "email", "course", "age")}}
        db["students"].append(student)
        save_db(db)
        self.send_json(201, student)

    # ---------- PUT ----------
    def do_PUT(self):
        is_api, sid = self.student_id()
        if not is_api or sid is None:
            return self.send_json(404, {"error": "Not found"})
        data = self.read_body()
        if data is None:
            return self.send_json(400, {"error": "Invalid JSON"})
        db = load_db()
        for i, s in enumerate(db["students"]):
            if s["id"] == sid:
                updated = {"id": sid, **{k: data.get(k, s.get(k)) for k in ("name", "email", "course", "age")}}
                db["students"][i] = updated
                save_db(db)
                return self.send_json(200, updated)
        self.send_json(404, {"error": "Student not found"})

    # ---------- DELETE ----------
    def do_DELETE(self):
        is_api, sid = self.student_id()
        if not is_api or sid is None:
            return self.send_json(404, {"error": "Not found"})
        db = load_db()
        remaining = [s for s in db["students"] if s["id"] != sid]
        if len(remaining) == len(db["students"]):
            return self.send_json(404, {"error": "Student not found"})
        db["students"] = remaining
        save_db(db)
        self.send_json(200, {})


if __name__ == "__main__":
    print(f"Mock API running. Open http://localhost:{PORT}  (API: http://localhost:{PORT}/students)")
    print("Press Ctrl + C to stop.")
    ThreadingHTTPServer(("localhost", PORT), Handler).serve_forever()
