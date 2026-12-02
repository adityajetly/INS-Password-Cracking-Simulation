# PRD — Password Security Toolkit

## 1. Project Overview

Build a **frontend-only Information & Network Security mini project** called:

**Password Security Toolkit**

The application demonstrates how passwords can be attacked and protected through interactive simulations.

### Tech Stack

* React + Vite
* JavaScript
* Tailwind CSS
* No backend
* No database
* No API

The project should run completely in the browser.

---

## 2. Main Modules

### A. Password Cracking Simulator

Implement controlled educational simulations of:

* Brute Force Attack
* Dictionary Attack
* Rule-Based Attack
* Rainbow Table

Show:

* Current candidate
* Attempts
* Progress
* Time
* Success/failure

Use only **small predefined/demo password spaces**.

### B. Password Defense

Include:

* Password strength checker
* Entropy estimation
* Common-password detection
* Character analysis
* Salt generation demonstration
* Argon2id hashing demonstration

Show visually:

**Password → Salt → Argon2id → Hash**

### C. Login Defense Simulator

Create a simulated login system demonstrating:

* Failed login attempts
* Rate limiting
* Increasing delay
* Temporary account lockout
* Security event log

This is only a local simulation, not real authentication.

### D. Morse Code

Implement:

* Text → Morse
* Morse → Text
* Copy
* Clear
* Morse reference table
* Optional audio playback

Clearly explain that **Morse Code is encoding, not encryption**.

---

## 3. Out-of-Syllabus Algorithm

The project must highlight **Rainbow Table** as the additional security technique implemented outside the regular syllabus.

Provide a simple visualization:

**Password → Hash → Rainbow Table → Lookup → Password**

Also demonstrate why **salting makes precomputed rainbow tables less effective**.

---

## 4. UI/UX Requirements

### IMPORTANT — UI MUST BE MINIMALISTIC

The application should have a **premium, modern, minimalistic UI inspired by Apple's design philosophy**, without copying Apple's exact interface or branding.

Use:

* Lots of whitespace
* Clean typography
* Simple navigation
* White/off-white background
* Dark text
* Subtle borders
* Soft shadows
* Rounded cards
* Minimal icons
* Smooth micro-animations
* Consistent spacing
* Responsive design

### DO NOT USE

* Hacker/matrix theme
* Neon green
* Excessive gradients
* Overly colorful dashboards
* Terminal-style UI
* Clutter
* Excessive animations
* Unnecessary components

The application should look like a **professional modern security education product**, not a hacking tool.

---

## 5. Main Pages

Create a simple navigation structure:

1. **Home**
2. **Cracking Simulator**
3. **Password Defense**
4. **Login Defense**
5. **Morse Code**
6. **Learn**

Home page should have a strong hero section:

> **Password Security Toolkit**
> Understand how passwords are attacked and how modern security protects them.

Then show four clean feature cards.

---

## 6. Educational Focus

Every major feature should have a small **"How it works"** explanation.

For example:

```text
Brute Force
Generate Candidate
       ↓
Compare
       ↓
Match?
```

and:

```text
Password
   ↓
Salt
   ↓
Argon2id
   ↓
Hash
```

Keep explanations short and easy to understand for a college viva.

---

## 7. Safety

This is an **educational simulator only**.

Do not implement:

* Real website attacks
* Real account attacks
* Credential stuffing
* Password harvesting
* Network attacks
* External authentication testing

Only use demo passwords and small controlled datasets.

Never store real passwords.

---

# 8. Development Requirements

Build the project in a clean, modular React structure.

Use reusable components and keep the code easy to understand.

Prioritize:

1. Correct security concepts
2. Working simulations
3. Excellent UI/UX
4. Clear visualizations
5. Clean and maintainable code

Do not add unnecessary backend functionality.

---

# 9. IMPORTANT — USE EXISTING AGENT SKILLS

**Use the agent skills that are already installed/available in the project environment.**

Before implementing the UI:

* Inspect the currently available agent skills.
* Identify relevant **UI/UX, frontend, design-system, accessibility, React, and code-quality skills**.
* Use those existing skills during development.
* **Do NOT install or add new skills if suitable skills are already available.**
* Follow the recommendations of the available UI/UX skills when designing the interface.
* Use the skills to improve spacing, typography, responsiveness, accessibility, component consistency, animations, and overall visual polish.

The final result should feel **professionally designed, minimalistic, and polished**, not like a basic student dashboard.

---

# 10. Implementation Order

Build in this order:

### Phase 1

Project setup + design system + navigation

### Phase 2

Minimalistic Home/Dashboard UI

### Phase 3

Password Analyzer

### Phase 4

Cracking Simulator

### Phase 5

Rainbow Table demonstration

### Phase 6

Password Defense + Argon2id/Salt demonstration

### Phase 7

Login Defense Simulator

### Phase 8

Morse Code

### Phase 9

Learn/Algorithm explanations

### Phase 10

Final UI/UX polish, responsiveness, accessibility, testing and cleanup

---

# 11. Final Goal

The finished project should clearly demonstrate:

**ATTACK → ANALYZE → PROTECT → DEFEND**

while remaining small enough to qualify as a **college Information & Network Security mini project**.

Focus on making the project **simple, visually impressive, technically meaningful, and easy to explain in a viva.**
