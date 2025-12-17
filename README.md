## 🧠 Learning HTTP Proxy with Node.js

This project is a **learning-focused HTTP proxy server** built with Node.js.
The goal of this repository is **not** to create a production-ready VPN or proxy service, but to deeply understand how HTTP requests work under the hood.

---

## 🚀 What this project does

* Creates a basic HTTP server using Node.js
* Uses `http-proxy` to forward incoming requests to a target website
* Logs real HTTP request data (headers, method, URL) to the console
* Demonstrates how a proxy acts as an intermediate server
* Helps visualize what information a browser sends by default

---

## 🧩 Why this project exists

Most tutorials explain proxies at a high level.
This project was built to inspect raw HTTP requests and understand:

* What data is sent by the browser
* What information is visible before any modification
* What a proxy changes and what it does not
* The difference between a server, a website, and a proxy layer

---

## 🛠 Tech Stack

* Node.js
* Native `http` module
* `http-proxy`

---

## 📌 Notes

* Runs locally on `localhost`
* No encryption or IP masking implemented
* Intended strictly for educational purposes

---

## ✨ Future Improvements

* Request header manipulation
* Dynamic target routing
* Logging middleware
* Express-based proxy implementation
