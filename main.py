#!/usr/bin/env python3
"""
Advanced Password Strength Checker
Run: python main.py
Starts a local server and opens the checker in your browser.
"""

import http.server
import socketserver
import webbrowser
import threading
import os

PORT = 8765
HOST = "127.0.0.1"

# ---------- Terminal version ----------
def terminal_checker():
    print("\n=== Password Strength Checker (Terminal) ===")
    password = input("Enter a password: ")

    score = 0
    tips = []

    if len(password) >= 8:
        score += 1
    else:
        tips.append("Use at least 8 characters.")

    if len(password) >= 12:
        score += 1
    else:
        tips.append("12+ characters is much stronger.")

    if any(ch.islower() for ch in password):
        score += 1
    else:
        tips.append("Add lowercase letters.")

    if any(ch.isupper() for ch in password):
        score += 1
    else:
        tips.append("Add uppercase letters.")

    if any(ch.isdigit() for ch in password):
        score += 1
    else:
        tips.append("Add numbers.")

    if any(ch in "!@#$%^&*()-_=+[]{};:,.<>?/" for ch in password):
        score += 1
    else:
        tips.append("Add special characters.")

    if score <= 2:
        strength = "Weak"
    elif score <= 4:
        strength = "Medium"
    else:
        strength = "Strong"

    print(f"\nStrength: {strength} ({score}/6)")
    if tips:
        print("Tips:")
        for t in tips:
            print(" -", t)


# ---------- Web server ----------
class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass  # quiet


def start_server():
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    with socketserver.TCPServer((HOST, PORT), Handler) as httpd:
        url = f"http://{HOST}:{PORT}/index.html"
        print(f"\n🌐 Web UI running at: {url}")
        print("   Press Ctrl+C to stop.\n")
        threading.Timer(1.0, lambda: webbrowser.open(url)).start()
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServer stopped.")


if __name__ == "__main__":
    print("1) Terminal checker")
    print("2) Web checker")
    choice = input("Choose [1/2]: ").strip()
    if choice == "2":
        start_server()
    else:
        terminal_checker()