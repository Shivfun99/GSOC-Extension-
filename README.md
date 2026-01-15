# GSoC Organization GitHub Finder 🚀

A lightweight Chrome extension that enhances
[gsocorganizations.dev](https://www.gsocorganizations.dev/)
by surfacing GitHub discovery links for Google Summer of Code organizations.

## ✨ Features
- Hover over any GSoC organization card
- Automatically detects the organization page (`/organization/<slug>/`)
- Shows a GitHub search link for the organization
- Works with modern SPA-based websites
- No backend, fully client-side

## 🧠 Why this exists
The GSoC organization listing does not expose GitHub links directly.
This extension reduces friction for students exploring open-source projects.

## 🛠 Tech Stack
- JavaScript (Vanilla)
- Chrome Extension (Manifest V3)
- DOM inspection & event delegation

## 📦 Installation (Developer Mode)
1. Clone the repository
2. Open `chrome://extensions`
3. Enable **Developer Mode**
4. Click **Load unpacked**
5. Select the project folder

## 📸 Demo
![Demo Screenshot](demo.png)

## 🚧 Future Improvements
- Direct GitHub org detection
- GitHub stars & repo count
- Caching using `chrome.storage`
- Firefox support

## 📄 License
MIT
