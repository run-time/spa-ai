# SPA-AI

AI-First Single-Page Application (SPA) Template

## Overview

This project is a modern, minimal single-page application template using native web components, state management, and best practices for maintainability and scalability. It is designed for rapid prototyping and learning, with a focus on clean architecture and reusable patterns.

## Features

- Native Web Components with Shadow DOM encapsulation
- Centralized state management (Redux-like pattern)
- Modular, reusable component structure
- Modern CSS and style encapsulation
- No build step required (runs directly in modern browsers)
- Easily extensible for new features

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm

### Installation

```sh
npm install
```

### Running the App

```sh
npm start
```

Open [http://localhost:42424](http://localhost:42424) in your browser.

### Development

- Edit components in `src/components/`
- Main app logic in `src/app-main.js` and `src/app-state.js`
- Use `npm run lint` and `npm run format` for code quality

## Project Structure

```
spa-ai/
├── src/
│   ├── app-main.js
│   ├── app-state.js
│   └── components/
│       ├── counter-input.js
│       └── counter-output.js
├── server.js
├── index.html
├── package.json
├── README.md
└── AGENTS.md
```

## Contributing

Pull requests and issues are welcome! Please follow code style and best practices.
