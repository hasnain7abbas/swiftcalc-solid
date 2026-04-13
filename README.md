<div align="center">

```
 ____          _  __ _    ____      _        ____        _ _     _
/ ___|_      _(_)/ _| |_ / ___|__ _| | ___  / ___|  ___ | (_) __| |
\___ \ \ /\ / / | |_| __| |   / _` | |/ __| \___ \ / _ \| | |/ _` |
 ___) \ V  V /| |  _| |_| |__| (_| | | (__   ___) | (_) | | | (_| |
|____/ \_/\_/ |_|_|  \__|\____\__,_|_|\___| |____/ \___/|_|_|\__,_|
```

**SwiftCalc-Solid** — High-performance STEM Calculator Suite

[![SolidJS](https://img.shields.io/badge/SolidJS-1.8-2c4f7c?style=flat-square&logo=solid&logoColor=white)](https://solidjs.com)
[![Tauri](https://img.shields.io/badge/Tauri-2.0-ffc131?style=flat-square&logo=tauri&logoColor=white)](https://tauri.app)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.4-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![mathjs](https://img.shields.io/badge/mathjs-13.0-ff6b35?style=flat-square)](https://mathjs.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-00e676?style=flat-square)](LICENSE)

*A blazing-fast, feature-rich calculator for engineers, scientists, and students.*

</div>

---

## Features

| Feature | Description |
|---|---|
| **Scientific Calculator** | Full expression evaluator powered by mathjs — supports trig, logarithms, powers, roots, and more |
| **DEG / RAD Toggle** | Switch between degree and radian modes for all trigonometric functions |
| **Calculation History** | Last 20 results stored and clickable — tap any entry to restore it |
| **Keyboard Support** | Full keyboard navigation: digits, operators, Enter, Backspace, Escape |
| **Function Plotter** | Plot up to 6 simultaneous functions using `function-plot` with zoom and pan |
| **Unit Converter** | 8 categories — Length, Mass, Temperature, Energy, Pressure, Force, Volume, Time |
| **Dark Theme** | Deep dark UI with cyan accent, built with Tailwind CSS custom design tokens |
| **Desktop App** | Native Windows / macOS / Linux installer via Tauri v2 |
| **Web App** | Runs in any modern browser — no installation required |

---

## Installation

### Desktop (Windows / macOS / Linux)

Download the latest installer from the [Releases](../../releases) page:

- **Windows**: `SwiftCalc-Solid_x.x.x_x64-setup.exe` or `.msi`
- **macOS**: `SwiftCalc-Solid_x.x.x_x64.dmg`
- **Linux**: `.AppImage` or `.deb`

### Web Version

Visit the hosted web app (no installation needed) — works in Chrome, Firefox, Edge, Safari.

---

## Build from Source

### Prerequisites

- [Node.js](https://nodejs.org) v18+
- [Rust](https://rustup.rs) (stable toolchain)
- [Tauri CLI prerequisites](https://tauri.app/start/prerequisites/) for your platform

### Web only (browser)

```bash
# Clone the repository
git clone https://github.com/hasnain7abbas/swiftcalc-solid.git
cd swiftcalc-solid

# Install dependencies
npm install

# Start dev server at http://localhost:1420
npm run dev

# Build for production
npm run build
npm run preview
```

### Desktop (Tauri)

```bash
# Install dependencies (includes @tauri-apps/cli)
npm install

# Run desktop app in development
npm run tauri dev

# Build native installer
npm run tauri build
```

The compiled installer will be in `src-tauri/target/release/bundle/`.

---

## Project Structure

```
swiftcalc-solid/
├── src/
│   ├── index.tsx            # SolidJS entry point
│   ├── App.tsx              # Root component
│   ├── index.css            # Tailwind + custom design tokens
│   └── components/
│       ├── Layout.tsx       # Tab navigation shell
│       ├── Calculator.tsx   # Scientific calculator
│       ├── Plotter.tsx      # Function graphing (function-plot)
│       └── UnitConverter.tsx # 8-category unit converter
├── src-tauri/
│   ├── tauri.conf.json      # Tauri app configuration
│   ├── Cargo.toml           # Rust dependencies
│   └── src/
│       ├── main.rs          # Tauri entry point
│       └── lib.rs           # App builder / plugin setup
├── index.html
├── vite.config.ts
├── tailwind.config.js
└── package.json
```

---

## Tech Stack

| Layer | Technology |
|---|---|
| UI Framework | [SolidJS](https://solidjs.com) — fine-grained reactivity, zero virtual DOM |
| Build Tool | [Vite](https://vitejs.dev) — lightning-fast HMR |
| Styling | [Tailwind CSS v3](https://tailwindcss.com) — utility-first with custom tokens |
| Math Engine | [mathjs](https://mathjs.org) — comprehensive expression parser |
| Graphing | [function-plot](https://github.com/mauriciopoppe/function-plot) — D3-based plotter |
| Desktop Runtime | [Tauri v2](https://tauri.app) — Rust-powered native shell |
| Language | [TypeScript 5](https://www.typescriptlang.org) — strict mode throughout |

---

## Credits

- **[seehiong](https://github.com/seehiong)** — inspiration and design direction for the STEM calculator concept
- **[Hasnain](https://github.com/hasnain7abbas)** (hasnain7abbas) — development, implementation, and Tauri integration

---

<div align="center">

Made with SolidJS + Tauri · MIT License

</div>
