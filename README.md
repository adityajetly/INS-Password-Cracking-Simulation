# INS Password Cracking Simulation & Security Toolkit

An interactive, frontend-only **Information & Network Security (INS)** educational web application that demonstrates how passwords are compromised and how modern cryptographic and authentication defenses protect against those attacks.

---

## Project Overview

**Password Security Toolkit** (`INS-Password-Cracking-Simulation`) is a browser-based security laboratory built with React, Vite, and Tailwind CSS. Designed with a clean, minimalistic interface, it walks learners through the complete security lifecycle—**Attack → Analyze → Protect → Defend**—using safe, self-contained simulations with zero backend dependencies or external network calls.

---

## Problem Statement

Weak password practices, predictable character substitutions, unsalted password hashes, and unprotected login endpoints remain leading causes of credential compromise. However, theoretical explanations of entropy, rainbow tables, memory-hard hashing, and rate limiting can be abstract without hands-on visualization.

This project addresses that gap by providing a controlled, safe, and interactive sandbox where students and learners can observe:
- How fast common and rule-transformed passwords fail against automated cracking techniques.
- Why precomputed rainbow tables break unsalted hashes and how unique salts neutralize them.
- How password entropy, memory-hard hashing (Argon2id), and authentication rate limiting mitigate real-world threats.
- Why encoding schemes such as Morse Code provide zero confidentiality compared to encryption or hashing.

---

## Features

### A. Password Cracking Simulator
- **Dictionary Attack:** Iterates through a controlled demo wordlist of common leaked passwords.
- **Rule-Based Attack:** Expands root dictionary words using common human transformation rules (capitalization, leet-speak substitutions like `a -> @` / `o -> 0`, appending years/numbers/symbols, and word doubling).
- **Brute Force Simulation:** Demonstrates character permutation guessing within a bounded educational search space.
- **Rainbow Table Lookup (Out-of-Syllabus Highlight):** Demonstrates $O(1)$ precomputed hash table lookup against unsalted hashes and explains how salting defeats it.
- **Live Telemetry:** Real-time candidate feed, simulation speed slider (`10ms`–`200ms`), attempt counter, elapsed time, and attempts-per-second rate.

### B. Password Defense & Modern Hashing
- **Strength & Entropy Analyzer:** Calculates character pool size ($N$) and estimated Shannon-style password entropy ($E = L \times \log_2(N)$) in bits.
- **Common Password Detection:** Flags passwords found in a built-in list of compromised/common passwords.
- **Complexity Checklist:** Evaluates length ($\ge 8$ characters), lowercase, uppercase, digits, and special symbols.
- **Salt & Argon2id Pipeline:** Generates random 16-byte (32-hex-character) salts and visualizes the formatted Argon2id output (`$argon2id$v=19$m=65536,t=3,p=4$<salt>$<hash>`).

### C. Login Defense Simulator
- **Simulated Authentication Portal:** Runs entirely in local React state using on-screen demo credentials (`admin` / `secure123`).
- **Incremental Rate Limiting:** Applies progressively increasing artificial delays (`400ms + attempts * 800ms`) after failed attempts.
- **Account Lockout:** Enforces a 15-second temporary suspension after 3 consecutive failed attempts, with a manual unlock override and simulator reset.
- **Bot Guess Simulation & Security Daemon Log:** One-click simulated bot attempt button paired with a live timestamped security event log.

### D. Morse Code & Encoding Fundamentals
- **Bidirectional Translation:** Live Plain Text $\leftrightarrow$ International Morse Code conversion (`A–Z`, `0–9`, word separator `/`).
- **Web Audio API Playback:** Synthesizes 650 Hz audio tones for dots and dashes directly in the browser.
- **Interactive Reference Table:** Clickable character grid (`A–Z`, `0–9`) plus copy-to-clipboard controls.
- **Encoding vs. Encryption Callout:** Explains why reversible, keyless encoding offers zero secrecy.

---

## Technologies Used

- **Frontend Framework:** React 19 (`react`, `react-dom`)
- **Build Tool:** Vite 8 (`vite`, `@vitejs/plugin-react`)
- **Styling:** Tailwind CSS v4 (`tailwindcss`, `@tailwindcss/vite`, `postcss`, `autoprefixer`)
- **Linting:** Oxlint (`oxlint`)
- **Browser APIs:** Web Audio API (Morse audio synthesis), Clipboard API

> No backend server, database, external API, or environment secrets are required.

---

## How the Application Works

1. **Module Navigation (`src/App.jsx`):** A top module selector lets users switch seamlessly between the four interactive labs without page reloads.
2. **Client-Side Execution:** All simulations run synchronously/asynchronously in browser memory using React hooks (`useState`, `useEffect`, `useRef`).
3. **Educational Sandboxing:** Attack simulations operate strictly against small, predefined demo wordlists and bounded demo parameters—never against external hosts or real user credentials.

### Project Structure

```text
INS-Password-Cracking-Simulation/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── CrackingSimulator.jsx   # Dictionary, Rule-Based, Brute Force & Rainbow Table labs
│   │   ├── PasswordDefense.jsx     # Entropy calculator, salt generator & Argon2id pipeline
│   │   ├── LoginDefense.jsx        # Rate limiting, exponential delay & account lockout demo
│   │   └── MorseCode.jsx           # Bidirectional Morse converter, Web Audio & encoding guide
│   ├── App.jsx                     # Main layout and module switcher
│   ├── index.css                   # Tailwind CSS v4 entry and utility styles
│   └── main.jsx                    # React application entry point
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
├── PRD.md                          # Project requirements document
└── README.md
```

---

## Security Concepts Demonstrated

| Concept | Module | Key Takeaway |
| :--- | :--- | :--- |
| **Dictionary & Rule Attacks** | Cracking Simulator | Predictable words and simple substitutions (e.g., `Password123`) are cracked rapidly. |
| **Brute Force Complexity** | Cracking Simulator | Keyspace grows exponentially ($N^L$); longer mixed passwords drastically raise attack cost. |
| **Rainbow Tables** | Cracking Simulator | Precomputed hash tables reverse unsalted hashes in $O(1)$ lookup time. |
| **Password Entropy** | Password Defense | Randomness and length expand the effective search space measured in bits. |
| **Cryptographic Salting** | Password Defense | Unique per-user random salts ensure identical passwords produce different hashes, defeating rainbow tables. |
| **Memory-Hard Hashing (Argon2id)** | Password Defense | High memory and iteration costs slow down GPU/ASIC cracking hardware. |
| **Rate Limiting & Lockouts** | Login Defense | Progressive delays and temporary lockouts throttle automated credential stuffing and brute-force bots. |
| **Encoding vs. Encryption** | Morse Code | Encoding transforms format without a secret key and provides zero confidentiality. |

---

## Installation and Setup Instructions

### Prerequisites
- **Node.js** (v18 or higher recommended)
- **npm** (comes bundled with Node.js)

### Local Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/<your-username>/INS-Password-Cracking-Simulation.git
   cd INS-Password-Cracking-Simulation
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open the local URL printed in the terminal (typically `http://localhost:5173`).

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server with HMR. |
| `npm run build` | Builds the production bundle into `dist/`. |
| `npm run preview` | Locally previews the production build. |
| `npm run lint` | Runs `oxlint` across the codebase. |

---

## Screenshots / Interface Preview

The application launches directly into the **Password & Network Security Lab** with four interactive tabs:
- **Cracking Simulator** — Configure target demo passwords, select an attack strategy, adjust simulation delay, and monitor live candidate attempts.
- **Password Defense** — Test password entropy, check common-password alerts, generate cryptographic salts, and inspect Argon2id hash anatomy.
- **Login Defense** — Test failed login attempts, observe progressive delays and 15-second lockouts, and review the live security daemon log.
- **Morse Code** — Translate text and Morse code in real time, play synthesized audio beeps, and inspect the International Morse Code reference grid.

---

## Future Improvements

- Real WebAssembly-backed Argon2id and PBKDF2/WebCrypto hashing modes for live client-side benchmark comparisons.
- Interactive step-by-step **Rainbow Table Reduction Chain** visualizer showing chain generation and collisions.
- Multi-Factor Authentication (TOTP / 2FA) simulation inside the Login Defense module.
- Exportable session summaries for classroom demonstrations and lab reports.
- Automated unit and component tests (e.g., Vitest + React Testing Library).

---

## Educational Disclaimer

This project is strictly an **educational Information & Network Security simulation** intended for academic learning, classroom demonstrations, and viva presentations.

- All cracking, login, and hashing simulations run **100% locally in your browser** against small, predefined demonstration datasets.
- Do **not** enter real personal, corporate, or production passwords into any simulation field.
- Never use security concepts or techniques outside authorized environments.
