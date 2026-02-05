#!/usr/bin/env python3
"""Launch the Shuffle Player locally.

Starts a local HTTP server and opens the player in your default browser.
"""

from __future__ import annotations

import contextlib
import http.server
import os
import socket
import threading
import webbrowser


def find_open_port() -> int:
    with contextlib.closing(socket.socket(socket.AF_INET, socket.SOCK_STREAM)) as sock:
        sock.bind(("", 0))
        return sock.getsockname()[1]


def run_server(directory: str, port: int) -> http.server.ThreadingHTTPServer:
    handler = http.server.SimpleHTTPRequestHandler
    os.chdir(directory)
    server = http.server.ThreadingHTTPServer(("", port), handler)
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    return server


def main() -> None:
    directory = os.path.dirname(os.path.abspath(__file__))
    port = find_open_port()
    server = run_server(directory, port)

    url = f"http://localhost:{port}/index.html"
    print("Shuffle Player running:", url)
    webbrowser.open(url)

    try:
        input("Press Enter to stop the server...\n")
    finally:
        server.shutdown()


if __name__ == "__main__":
    main()
