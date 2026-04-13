<div align="center">

```
 ███████╗██╗    ██╗██╗███████╗████████╗ ██████╗ █████╗ ██╗      ██████╗
 ██╔════╝██║    ██║██║██╔════╝╚══██╔══╝██╔════╝██╔══██╗██║     ██╔════╝
 ███████╗██║ █╗ ██║██║█████╗     ██║   ██║     ███████║██║     ██║
 ╚════██║██║███╗██║██║██╔══╝     ██║   ██║     ██╔══██║██║     ██║
 ███████║╚███╔███╔╝██║██║        ██║   ╚██████╗██║  ██║███████╗╚██████╗
 ╚══════╝ ╚══╝╚══╝ ╚═╝╚═╝        ╚═╝    ╚═════╝╚═╝  ╚═╝╚══════╝ ╚═════╝
                              ── SOLID EDITION ──
```

### ⚡ The Ultimate High-Performance STEM Calculator Suite

[![SolidJS](https://img.shields.io/badge/SolidJS-2c4f7c?style=for-the-badge&logo=solid&logoColor=white)](https://www.solidjs.com)
[![Tauri](https://img.shields.io/badge/Tauri-24C8D8?style=for-the-badge&logo=tauri&logoColor=white)](https://tauri.app)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![mathjs](https://img.shields.io/badge/math.js-orange?style=for-the-badge&logo=javascript&logoColor=white)](https://mathjs.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

> Built for scientists, engineers, and researchers who demand precision at every keystroke.

[Features](#-features) · [Installation](#-installation) · [Build from Source](#-build-from-source) · [Tech Stack](#-tech-stack) · [Credits](#-credits--acknowledgements)

</div>

---

## 🗺️ Project Directive

This document is the **master specification** for building `SwiftCalc-Solid` — a hyper-optimized rewrite of the open-source [`seehiong/swift-calc`](https://github.com/seehiong/swift-calc), engineered from the ground up to eliminate React's Virtual DOM overhead, replace Chart.js with a dedicated math-rendering pipeline, and ship as both a **static web app** and a **native Windows desktop installer** via Tauri.

---

## ✨ Features

| Module | Capability |
|--------|-----------|
| 🧮 **Scientific Calculator** | Trig, Log, Ln, Exp, Modulo, Roots · History tape · Full keyboard & Numpad support |
| 📈 **High-Performance Plotter** | Multi-equation graphing · Smooth pan & zoom · Hover coordinates · Color-coded lines |
| 🔄 **Unit Converter** | Physics · Engineering · Chemistry · 8 categories including Pressure, Energy & Force |
| 🌙 **Dark Mode** | Sleek, scientific UI — dark by default, professionally crafted |
| 📦 **Native Desktop** | `.exe` / `.msi` Windows installers compiled via Tauri (Rust backend) |
| 🌐 **Web Version** | Static deploy to GitHub Pages — zero backend required |

---

## 🏗️ Tech Stack

```
┌─────────────────────────────────────────────────────────────┐
│                     SwiftCalc-Solid                         │
│                                                             │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │ SolidJS  │  │ Tailwind │  │  mathjs  │  │  Tauri   │  │
│  │(No VDOM) │  │   CSS    │  │  Engine  │  │ (Rust)   │  │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘  │
│                                                             │
│        Vite Build  ·  TypeScript  ·  Plotly / FnPlot       │
└─────────────────────────────────────────────────────────────┘
```

### Why This Stack?

- **SolidJS** — Fine-grained reactivity with zero Virtual DOM overhead. Signals update only the exact DOM node that changed — critical for real-time graph rendering.
- **Tauri** — Rust-powered desktop wrapper produces `.exe` / `.msi` bundles that are 10× smaller than Electron equivalents.
- **math.js** — Battle-tested symbolic math engine supporting complex expressions, matrices, units, and calculus basics.
- **Plotly.js / function-plot** — Purpose-built for continuous mathematical plotting with smooth WebGL acceleration — Chart.js replacement.

---

## 📋 Architectural Blueprint

### 1. Architectural Overhaul

Initialize the project with:

- **Frontend:** SolidJS (TypeScript template via Vite)
- **Styling:** Tailwind CSS + custom scientific UI theme (dark mode included)
- **Math Engine:** `mathjs`
- **Graphing:** `function-plot` or `Plotly.js` — **Chart.js is dropped**
- **Desktop:** Tauri (Rust) → `.exe` + `.msi` for Windows

### 2. Core Module Requirements

#### 🧮 A. Scientific Calculator
- Standard arithmetic + advanced STEM functions (Trig, Log, Ln, Exp, Modulo, Roots)
- Scrollable history tape / calculation log
- Full physical keyboard support: **Numpad**, **Enter** to evaluate, **Escape** to clear

#### 📈 B. High-Performance Graphing Plotter
- Multiple simultaneous equation inputs (`f(x) = ...`, `g(x) = ...`)
- Lag-free drag/pan + scroll-wheel zoom
- Coordinate display on hover/click
- Color-coded, labeled graph lines

#### 🔄 C. Unit Converter
- Comprehensive STEM conversions across:
  `Length` · `Mass` · `Volume` · `Temperature` · `Pressure` · `Energy` · `Force` · `Time`

### 3. Build & Deployment Targets

```bash
# Static website → GitHub Pages
npm run build

# Tauri Windows installers → .exe + .msi
npm run tauri build
```

Configuration managed through:
- `vite.config.ts` — frontend build
- `src-tauri/tauri.conf.json` — desktop bundle settings

---

## 📦 Installation

### Option A — Download Desktop App *(recommended for end users)*

1. Go to the [Releases](../../releases) page
2. Download the latest `.msi` (installer) or `.exe` (portable) for Windows
3. Run the installer — no additional runtime required

### Option B — Use the Web Version

Visit the live deployment on **GitHub Pages**:
```
https://<your-github-username>.github.io/swiftcalc-solid
```

---

## 🔧 Build from Source

### Prerequisites

| Tool | Version |
|------|---------|
| Node.js | ≥ 18.x |
| Rust + Cargo | latest stable |
| Tauri CLI | v2.x |

### Steps

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/swiftcalc-solid.git
cd swiftcalc-solid

# 2. Install frontend dependencies
npm install

# 3a. Run in dev mode (browser)
npm run dev

# 3b. Run in dev mode (Tauri desktop window)
npm run tauri dev

# 4a. Build static web output
npm run build

# 4b. Build Windows installers (.exe / .msi)
npm run tauri build
```

Output artifacts will be in:
- **Web:** `dist/`
- **Desktop:** `src-tauri/target/release/bundle/`

---

## 🎨 UI Preview

```
╔══════════════════════════════════════════════════════════╗
║  ⚡ SwiftCalc-Solid          [Scientific] [Graph] [Unit] ║
╠══════════════════════════════════════════════════════════╣
║                                                          ║
║   ┌──────────────────────────────────────────────────┐  ║
║   │              2 × sin(π/4) + ln(e²)               │  ║
║   │                        = 3.414...                 │  ║
║   └──────────────────────────────────────────────────┘  ║
║                                                          ║
║   [sin] [cos] [tan]  [ln]  [log]  [√]   [^]   [π]  [e] ║
║   [ 7 ]  [ 8 ]  [ 9 ]  [ / ]    [( )]    [CE]   [C]    ║
║   [ 4 ]  [ 5 ]  [ 6 ]  [ × ]    [mod]    [±]   [←]    ║
║   [ 1 ]  [ 2 ]  [ 3 ]  [ - ]    [x²]    [1/x]  [%]    ║
║   [ 0 ]       [ . ]   [ + ]         [  =  Enter  ]      ║
╚══════════════════════════════════════════════════════════╝
```

---

## 🤝 Credits & Acknowledgements

This project is a hyper-optimized, high-performance evolution of the original [SwiftCalc](https://github.com/seehiong/swift-calc).

- **Original Concept & Logic:** Huge thanks to [seehiong](https://github.com/seehiong) for creating the initial SwiftCalc project. Their foundational work paved the way for this optimized rewrite.
- **Re-architecture & Expansion:** Rebuilt with SolidJS, Tauri, and advanced plotting engines by [Hasnain](https://github.com/hasnain).

---

<div align="center">

**License:** MIT — free to fork, build upon, and optimize further.

[![GitHub stars](https://img.shields.io/github/stars/hasnain/swiftcalc-solid?style=social)](https://github.com/hasnain/swiftcalc-solid)
[![GitHub forks](https://img.shields.io/github/forks/hasnain/swiftcalc-solid?style=social)](https://github.com/hasnain/swiftcalc-solid/fork)

*SwiftCalc-Solid — Because every millisecond counts in science.*

</div>
