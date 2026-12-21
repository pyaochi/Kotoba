#!/usr/bin/env python3
"""Serve Kotoba locally using only Python's standard library.

Usage:
    python serve.py            # serves on http://localhost:8080/ and opens it
    python serve.py 8123       # try port 8123 first (walks up if it is busy)
    python serve.py --no-open  # print the address without opening a browser

The site is completely static, so this script only exists to give the browser
a proper http://localhost address (needed for clipboard, speech and full
font/storage behaviour in every browser).
"""
from __future__ import annotations

import argparse
import functools
import http.server
import os
import socket
import sys
import threading
import webbrowser

ROOT = os.path.dirname(os.path.abspath(__file__))
DEFAULT_PORT = 8080


class Handler(http.server.SimpleHTTPRequestHandler):
    # Explicit MIME types so the site behaves the same on every OS.
    extensions_map = {
        **http.server.SimpleHTTPRequestHandler.extensions_map,
        ".html": "text/html; charset=utf-8",
        ".css": "text/css; charset=utf-8",
        ".js": "text/javascript; charset=utf-8",
        ".json": "application/json; charset=utf-8",
        ".svg": "image/svg+xml",
        ".woff2": "font/woff2",
        ".txt": "text/plain; charset=utf-8",
        ".md": "text/plain; charset=utf-8",
    }

    def end_headers(self):
        # While editing locally, never let the browser hold on to an old copy.
        self.send_header("Cache-Control", "no-store, max-age=0")
        super().end_headers()

    def log_message(self, format, *args):
        # Keep the console quiet; only surface 4xx/5xx problems.
        if len(args) > 1 and str(args[1])[:1] in ("4", "5"):
            super().log_message(format, *args)


class Server(http.server.ThreadingHTTPServer):
    daemon_threads = True
    # SO_REUSEADDR is helpful on macOS/Linux, but on Windows it lets a second
    # process silently share a port that is already in use. Avoid it there.
    allow_reuse_address = os.name != "nt"

    def handle_error(self, request, client_address):
        error = sys.exc_info()[1]
        if isinstance(error, (ConnectionError, TimeoutError)):
            return
        super().handle_error(request, client_address)


def find_port(host, start, attempts=40):
    """Return the first free TCP port at or after ``start``."""
    for port in range(start, start + attempts):
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as probe:
            try:
                probe.bind((host, port))
            except OSError:
                continue
        return port
    raise SystemExit(
        f"No free port found between {start} and {start + attempts - 1}. "
        "Pass a different port, e.g. `python serve.py 9000`."
    )


def main(argv=None):
    parser = argparse.ArgumentParser(
        description="Serve the Kotoba Japanese-learning site on localhost."
    )
    parser.add_argument(
        "port",
        nargs="?",
        type=int,
        default=int(os.environ.get("KOTOBA_PORT", DEFAULT_PORT)),
        help=f"first port to try (default {DEFAULT_PORT})",
    )
    parser.add_argument(
        "--host",
        default="127.0.0.1",
        help="interface to bind to (default 127.0.0.1, this computer only)",
    )
    parser.add_argument(
        "--no-open",
        action="store_true",
        help="do not open the browser automatically",
    )
    args = parser.parse_args(argv)

    if not os.path.isfile(os.path.join(ROOT, "index.html")):
        raise SystemExit("index.html was not found next to serve.py.")

    port = find_port(args.host, args.port)
    handler = functools.partial(Handler, directory=ROOT)
    server = Server((args.host, port), handler)
    host = "localhost" if args.host in ("127.0.0.1", "0.0.0.0") else args.host
    url = f"http://{host}:{port}/"

    print()
    print("  Kotoba - local preview")
    print(f"  {url}")
    print("  Press Ctrl+C to stop.")
    print()

    if not args.no_open:
        threading.Timer(0.6, lambda: webbrowser.open(url)).start()

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\n  Stopped. またね。")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
