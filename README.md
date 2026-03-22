# 🌑 Final Fantasy Versus XIII | The Unspoken Archive

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)

A senior-level Frontend architecture showcase and digital museum dedicated to the original, darker vision of *Final Fantasy Versus XIII* (circa 2013). This project is a fully responsive, interactive Single Page Application (SPA) built to demonstrate raw frontend engineering skills without the reliance on modern Node.js build tools.

## 🌐 Live Access

Experience the application directly in your browser, no installation required:
**[👉 Explore the Versus XIII page here](https://nickomega84.github.io/Versus-XIII/)

---

## ⚙️ Core Technical Achievements

* **Zero-Dependency React Architecture:** Built entirely utilizing React and ReactDOM via CDN, with on-the-fly JSX compilation using Babel. This demonstrates a fundamental understanding of React's core rendering engine and state management (`useState`) outside the comfort zone of Vite or Create React App.
* **Dynamic Content Routing:** Implements a custom `switch`-based rendering logic (`renderContent`) to seamlessly swap database categories (Characters, Lore, Worlds, Arsenal, Archives) without page reloads, simulating a robust routing system.
* **Local Asset Architecture:** Engineered to bypass external server CORS and Anti-Hotlinking (Opaque Response Blocking) protections by strictly utilizing a highly organized local asset pipeline.
* **Secure Media Embedding:** Handles complex iframe integrations (YouTube embed protocols) to render external video content natively within the application's UI frame.

---

## 🎨 UI/UX & The "Dark Aero" Aesthetic

The visual design is a meticulous reconstruction of the "Dark Aero" aesthetic—a sophisticated blend of early 2010s Frutiger Aero and high-end gothic minimalism. 

* **Advanced Glassmorphism:** Utilizes CSS `backdrop-filter`, complex linear gradients, and precise rgba() values to create a "smoked glass" effect that reacts to user interaction.
* **CSS Variable Theming:** Driven entirely by a centralized `:root` variable system, ensuring absolute consistency across the absolute black, charcoal, and pure white color palette.
* **BEM Methodology:** The CSS is written following strict Block Element Modifier (BEM) conventions, making the codebase highly scalable and readable.
* **Responsive Grid System:** Adapts flawlessly to any screen size using CSS Grid (`repeat(auto-fill, minmax())`), ensuring the digital dossiers look impeccable on both mobile devices and widescreen monitors.

---

## 🚀 How to Launch Locally

This application is built for immediate deployment. No `npm install` or build steps are required.

1. **Clone the repository:**
```bash
git clone [https://github.com/nickomega84/versus-xiii-wiki.git
```
2. **Launch:** Open `index.html` directly in your browser. (Note: Using a local server extension like VS Code's *Live Server* or running `python -m http.server` is recommended to prevent aggressive browser CORS policies from blocking the Babel compiler).

---

## ⚖️ Disclaimer
This is a non-commercial, fan-made portfolio project created strictly for educational and architectural demonstration purposes. All characters, lore, and images are the intellectual property of Square Enix.