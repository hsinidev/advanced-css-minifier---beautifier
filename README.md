# Advanced CSS Minifier & Beautifier

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/react-v18+-61DAFB.svg)
![TypeScript](https://img.shields.io/badge/typescript-v5+-3178C6.svg)
![Vite](https://img.shields.io/badge/vite-v4+-646CFF.svg)

A professional, high-performance web application designed to optimize CSS stylesheets. Built with a privacy-first architecture, this tool allows developers to compress code for production or beautify it for debugging, all within a modern, galaxy-themed interface.

## 🚀 Live Demo

<a href="https://doodax.com/tools/advanced-css-minifier-&-beautifier/index.html" target="_blank"><strong>View Live Application (doodax.com)</strong></a>

## Key Features

- **Immersive UX**: Stunning animated galaxy background with glassmorphism UI design.
- **Dual-Mode Processing**:
  - **Minify**: Advanced compression algorithms to reduce file size (removes whitespace, comments, redundant chars).
  - **Beautify**: Intelligent formatting with customizable indentation (2, 4, or 8 spaces).
- **Client-Side Privacy**: All processing happens locally in the browser. No code is sent to servers.
- **SEO Optimized**: Features comprehensive Schema.org structured data, meta tags, and semantic HTML.
- **Responsive & Mobile-First**: Fully optimized for all device sizes.
- **Developer Friendly**: Syntax highlighting, auto-update mode, and direct file download.

## Project Structure

The project follows a scalable component-based architecture:

```
/
├── public/                 # Static assets
│   ├── favicon.svg         # App Icon
│   ├── robots.txt          # SEO Crawler Directives
│   └── sitemap.xml         # SEO Sitemap
├── src/
│   ├── components/         # React Components
│   │   ├── ControlPanel.tsx # Buttons and Settings
│   │   ├── EditorPanel.tsx  # Text Areas with Syntax logic
│   │   ├── Footer.tsx       # Credits and Links
│   │   ├── Header.tsx       # Navigation and Modals
│   │   ├── Modal.tsx        # Reusable Pop-up Wrapper
│   │   └── SeoArticle.tsx   # Expandable SEO Content Content
│   ├── services/           # Logic Layer
│   │   └── cssProcessor.ts  # Minification/Beautification Algorithms
│   ├── App.tsx             # Main Layout & State
│   ├── index.tsx           # Entry Point
│   └── index.html          # HTML Template & Global CSS
└── README.md               # Documentation
```

## Getting Started

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/hsinidev/css-tool.git
    cd css-tool
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run development server:**
    ```bash
    npm run dev
    ```

4.  **Build for production:**
    ```bash
    npm run build
    ```

## SEO & Performance

This application is built with core web vitals in mind:
- **LCP (Largest Contentful Paint)**: Optimized via lightweight assets.
- **SEO**: Includes full JSON-LD Schema for `WebApplication`, `Article`, and `FAQPage`.
- **Accessibility**: ARIA labels and semantic HTML used throughout.

## Author

**HSINI MOHAMED**
- Website: [doodax.com](https://doodax.com)
- GitHub: [github.com/hsinidev](https://github.com/hsinidev)
- Email: hsini.web@gmail.com

## License

This project is open-source and available under the MIT License.

---

<div align="center">
  <strong>Powered by HSINI MOHAMED</strong>
</div>
