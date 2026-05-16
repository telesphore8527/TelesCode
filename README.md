# TelesCode 🚀

TelesCode is a lightweight, responsive, and secure online code editor and interpreter for HTML, CSS, and JavaScript. It provides a real-time development environment perfect for learning and testing web code directly in your browser.

## ✨ Features
* **Real-time Live Preview:** Instantly see your code updates in an embedded, interactive `<iframe>`.
* **Advanced Code Editors:** Integrated with **CodeMirror** (Material Darker theme) featuring line numbering, bracket matching, automatic tag closing, and smart code wrapping.
* **Local Project Management:** Save, list, open, and delete your code projects directly within the browser using `localStorage`.
* **Demo Examples Included:** Built-in boilerplate codes to test the interpreter right away.
* **Privacy Focused:** Completely client-side execution. No user data or code is uploaded to external servers.
* **Responsive Layout:** Optimized navigation with an adaptive mobile sidebar menu.

## 🛠️ Tech Stack & Dependencies
* **Core Languages:** HTML5, CSS3, JavaScript (ES6+)
* **Code Mirror (v5 Library):** Handles syntax highlighting and auto-closing behaviors (`htmlmixed`, `css`, `javascript`).
* **FontAwesome:** For interface iconography.

## 📁 Project Structure Overview
* `index.html` - Application skeleton, popups (save/projects/about), and editor panels.
* `index.js` - CodeMirror orchestration, application states, `localStorage` persistence, and the dynamic `srcdoc` preview runner.
* `index.css` - Custom layouts, themes, responsive queries, and animations.
* `car.txt` - Demo file featuring a fully animated CSS car driving into the night with dynamic JS headlights.
* `bgSwitch.txt` - Demo file featuring a clean layout with a JavaScript random color background switcher.

## 📦 Running Locally
1. Clone this repository to your machine:
   ```bash
   git clone https://github.com
   ```
2. Make sure the dependencies folder structure matches:
   ```text
   ├── asserts/
   │   ├── codemirror-min/
   │   └── fontawesome-min/
   ```
3. Open `index.html` inside any modern web browser to start coding.

## 📄 License
This project is open-source and available under the MIT License.
