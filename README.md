# 🎨 AI Website UI Reviewer

[![React](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.0-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-5.0-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![Playwright](https://img.shields.io/badge/Playwright-1.40+-2EAD33?style=for-the-badge&logo=playwright&logoColor=white)](https://playwright.dev/)
[![Ollama](https://img.shields.io/badge/Ollama-qwen2.5:3b-000000?style=for-the-badge&logo=ollama&logoColor=white)](https://ollama.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

An intelligent, full-stack web application that performs automated **UI/UX, Accessibility (A11y), SEO, and Visual Hierarchy audits** for any website URL. 

Powered by **Playwright browser automation**, custom real-time **DOM inspection algorithms**, and local **Ollama AI models (`qwen2.5:3b`)**, this tool delivers detailed scorecards, structured issue logs, strengths analysis, actionable UI recommendations, and interactive DOM inspection.

---

## ✨ Key Features

- 📸 **Automated Full-Page Screenshot Capture**: Renders target URLs in a headless Playwright Chromium instance and captures full-resolution page screenshots.
- 🔍 **Real DOM Extraction Engine**: Analyzes structural markup, heading hierarchies ($H1-H6$), link validation, alt text presence, interactive buttons, form input controls, and contrast ratios.
- 🤖 **Local AI UI Evaluation**: Uses Ollama with `qwen2.5:3b` (or Gemini AI) to perform hallucination-free audits grounded strictly in actual extracted DOM data and visual layouts.
- 📊 **Comprehensive Scorecards**: Generates granular numerical scores (0–10) across key vectors:
  - Overall UX
  - Visual Design / UI Layout
  - Accessibility (A11y)
  - SEO Compliance
  - Performance & Structure
- 🚦 **Categorized Issue Tracker**: Pinpoints UI flaws categorized by severity:
  - 🔴 **Critical**: Broken accessibility, missing main headings, high bounce risks.
  - 🟡 **Moderate**: Poor visual hierarchy, insufficient contrast, missing image captions.
  - 🟢 **Minor**: Sub-optimal spacing, minor styling enhancements.
- 🌳 **Interactive DOM Inspector**: Rich component tree viewer displaying extracted metadata, element frequencies, tag counts, and attributes.
- 🖼️ **Zoomable Screenshot Previewer**: Inspect captured full-page screenshots directly inside the dashboard with responsive controls.
- 📄 **Exportable Audit Reports**: Print-friendly or downloadable audit summary cards for client deliverables and dev teams.
- 🌙 **Modern Dark Theme UI**: Built with React 19, Tailwind CSS v4, smooth animations, and Lucide iconography.

---

## 🏗️ Architecture & Workflow

```mermaid
flowchart TD
    A[👤 User Enters URL] -->|POST /api/analyze| B[🚀 Express Server]
    B --> C[🎭 Playwright Headless Browser]
    C -->|Capture Full Page| D[📸 Full-Page Screenshot]
    C -->|Extract DOM Metrics| E[🔍 Real DOM Data Extractor]
    E --> F[headings, buttons, links, images, inputs, a11y]
    D --> G[🤖 Ollama AI Engine qwen2.5:3b]
    F --> G
    G -->|Structured Evaluation JSON| H[📊 Comprehensive UI/UX Audit]
    H -->|Response| I[🖥️ React 19 Frontend Dashboard]
    I --> J[Score Cards]
    I --> K[Categorized Issues & Strengths]
    I --> L[Interactive DOM Tree Inspector]
    I --> M[Full Screenshot Preview]
```

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **HTTP Client**: [Axios](https://axios-http.com/)

### Backend
- **Runtime**: [Node.js](https://nodejs.org/) + [Express 5](https://expressjs.com/)
- **Browser Automation**: [Playwright Chromium](https://playwright.dev/)
- **AI Intelligence**: [Ollama](https://ollama.com/) (`qwen2.5:3b` model) / Google Generative AI SDK
- **Utilities**: `dotenv`, `cors`, `path`

---

## 🚀 Quick Start Guide

### Prerequisites

Before starting, ensure you have the following installed:
1. **Node.js** (`v18.0.0` or higher) & `npm`
2. **Ollama** installed locally ([Download Ollama](https://ollama.com/download))
   - Pull the required model:
     ```bash
     ollama pull qwen2.5:3b
     ```

---

### Step 1: Clone the Repository

```bash
git clone https://github.com/your-username/ai-ui-reviewer.git
cd ai-ui-reviewer
```

---

### Step 2: Backend Setup

1. Navigate to the server folder:
   ```bash
   cd server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Install Playwright browser binaries:
   ```bash
   npx playwright install chromium
   ```

4. Set up environment variables:
   Create a `.env` file in the `server` directory:
   ```env
   PORT=5000
   OLLAMA_HOST=http://127.0.0.1:11434
   # Optional: GEMINI_API_KEY=your_gemini_api_key_here
   ```

5. Start the backend dev server:
   ```bash
   npm run dev
   ```
   > The server will start on `http://localhost:5000`

---

### Step 3: Frontend Setup

1. Open a new terminal and navigate to the `client` folder:
   ```bash
   cd client
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the Vite development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit:
   `http://localhost:5173`

---

## 📡 API Reference

### Health Check
- **Endpoint**: `GET /api/health`
- **Description**: Returns backend service status.
- **Response**:
  ```json
  {
    "status": "ok",
    "timestamp": "2026-07-21T12:00:00.000Z",
    "service": "AI Website UI Reviewer Backend"
  }
  ```

### Analyze Website
- **Endpoint**: `POST /api/analyze`
- **Headers**: `Content-Type: application/json`
- **Request Body**:
  ```json
  {
    "url": "https://example.com"
  }
  ```
- **Response Overview**:
  ```json
  {
    "success": true,
    "url": "https://example.com",
    "screenshotUrl": "http://localhost:5000/screenshots/example_com_1721560000000.png",
    "timestamp": "2026-07-21T12:00:00.000Z",
    "domData": {
      "pageTitle": "Example Domain",
      "headings": { "total": 1, "h1Count": 1 },
      "buttons": { "total": 0 },
      "links": { "total": 1, "withoutText": 0 },
      "images": { "total": 0, "missingAlt": 0 }
    },
    "review": {
      "scores": {
        "overall": 8.5,
        "ui": 8,
        "ux": 9,
        "accessibility": 8,
        "seo": 9,
        "performance": 8.5
      },
      "strengths": ["Clean typography", "Single H1 tag properly structured"],
      "issues": [
        {
          "severity": "minor",
          "category": "Visual Hierarchy",
          "message": "Add a prominent call-to-action button."
        }
      ],
      "suggestions": ["Include visual media or icons to enhance engagement."]
    }
  }
  ```

---

## 📁 Project Structure

```
ai-ui-reviewer/
├── client/                     # Frontend Application (React 19 + Vite)
│   ├── public/                 # Static public assets
│   ├── src/
│   │   ├── components/         # Modular UI Components
│   │   │   ├── Alert.jsx               # Dynamic alerts & warnings
│   │   │   ├── AnalysisLoader.jsx      # Animated auditing status steps
│   │   │   ├── DomInspector.jsx        # Tree view of extracted DOM data
│   │   │   ├── DomStatsGrid.jsx        # Grid cards for page metrics
│   │   │   ├── IssuesList.jsx          # Categorized UI/UX issues list
│   │   │   ├── Navbar.jsx              # Application Header
│   │   │   ├── Report.jsx              # Exportable summary view
│   │   │   ├── ScoreCard.jsx           # Overall and dimension score gauges
│   │   │   ├── ScreenshotPreview.jsx   # Full-page screenshot viewer
│   │   │   ├── StrengthsList.jsx       # Positive UX findings list
│   │   │   ├── SuggestionsList.jsx     # Actionable design improvements
│   │   │   └── UrlForm.jsx             # Target URL submission form
│   │   ├── App.jsx             # Main Application Shell
│   │   ├── App.css              # Custom styling extensions
│   │   ├── index.css            # Tailwind CSS directives & theme variables
│   │   └── main.jsx             # React entrypoint
│   ├── package.json
│   └── vite.config.js
│
├── server/                     # Backend API Server (Express + Playwright + Ollama)
│   ├── screenshots/            # Saved screenshot captures
│   ├── services/
│   │   ├── domExtractor.js      # Headless DOM metrics extraction script
│   │   ├── ollamaService.js     # AI prompt orchestration & Ollama engine
│   │   └── screenshotService.js # Playwright screenshot capture service
│   ├── utils/
│   │   └── validateUrl.js       # URL validation & normalization helper
│   ├── index.js                # Express Server API routes & listener
│   ├── package.json
│   └── .env                    # Environment variables configuration
│
└── README.md                   # Project Documentation
```

---

## 🤝 Contributing

Contributions are welcome! Follow these steps to contribute:

1. Fork the Repository.
2. Create a Feature Branch (`git checkout -b feature/amazing-feature`).
3. Commit your Changes (`git commit -m 'Add amazing feature'`).
4. Push to the Branch (`git push origin feature/amazing-feature`).
5. Open a Pull Request.

---

## 📜 License

This project is open-source and licensed under the [MIT License](LICENSE).

---

<p align="center">
  Made with ❤️ for  Designers & Web Developers
</p>
