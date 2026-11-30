# 📻 The Operator's Last Shift
### The Last Transmission — Transmission #002

> *"Static, distance, and one signal that still remembers the way back"*

**The station is still on air. The page isn't**

The Operator's Last Shift transforms an ordinary 404 error into an immersive experience inside an abandoned radio broadcasting station.

Somewhere between static and silence, one forgotten frequency is still transmitting. Tune into 40.4 MHz, recover the operator's final broadcast, uncover hidden archive messages, and find your way home.

## 🌑 About the Project

What if a missing webpage wasn't an error, but a forgotten radio transmission?

Instead of displaying a conventional 404 screen, The Operator's Last Shift takes visitors into a mysterious analog radio station where the final broadcast is waiting to be discovered.

Visitors become signal operators, exploring an abandoned control room, tuning an old receiver, and recovering fragments of a mysterious final message.

The experience combines atmospheric storytelling, interactive controls, analog-inspired visuals, and helpful navigation into one memorable error page.

## ✨ Features

### 📡 Interactive Frequency Receiver
- Functional analog frequency tuning dial.
- Tune the receiver to the target frequency: 40.4 MHz.
- Responsive signal strength visualization.
- Keyboard and touch-friendly controls.
- Signal recovery interaction.

### 🎙️ The Final Transmission
- Hidden broadcast message.
- Cinematic message reveal.
- Replay and reset interaction.
- Recording status indicators.

### 🔴 Secret Archive
- Discover hidden station messages.
- Explore mysterious recording fragments.
- Unlock secrets through optional interactions.

### 📟 Atmospheric Interface
- Vintage radio station aesthetic.
- Analog frequency scales.
- Signal interference effects.
- Recording indicators and technical readouts.
- Subtle cinematic animations.

### 🏠 Helpful Recovery
- Clear Return Home navigation.
- Displays the requested missing pathname.
- Does not require completing the interaction to leave.
- Works without browser history.

### ♿ Accessibility & Performance
- Responsive desktop and mobile layouts.
- Keyboard navigation.
- Visible focus states.
- Reduced-motion support.
- Silent-by-default experience.
- Lightweight frontend implementation.

## 🎨 Design System

The visual identity is inspired by abandoned broadcasting stations, analog receivers, and forgotten radio transmissions.

| Color | Hex | Purpose |
|---|---|---|
| Blackout Cabinet | `#12090c` | Main background |
| Station Lettering | `#f1e6d6` | Primary typography |
| Recording Ink | `#ff5c61` | Warnings and indicators |
| Tuning Phosphor | `#9dff7a` | Signal and frequency display |
| Muted Panel | `#241619` | Interface surfaces |

The interface uses atmospheric darkness, restrained red accents, phosphor-green signal indicators, and readable typography.

## 🛠️ Tech Stack

- React
- Vite
- JavaScript
- CSS3
- HTML5
- SVG
- Lucide React (if included in the implementation)

The project is designed as a lightweight standalone frontend without requiring a backend for its core experience.

## 📂 Project Structure

```text
The-Operators-Last-Shift/
│
├── public/
│   └── favicon.svg
│
├── src/
│   ├── components/
│   │   ├── RadioConsole.jsx
│   │   ├── FrequencyDial.jsx
│   │   ├── TransmissionPanel.jsx
│   │   ├── SignalVisualizer.jsx
│   │   ├── SecretArchive.jsx
│   │   └── RecoveryNavigation.jsx
│   │
│   ├── styles/
│   │   ├── global.css
│   │   ├── radio.css
│   │   └── responsive.css
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (18 or later recommended)
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/YOUR-USERNAME/The-Operators-Last-Shift.git
```

Navigate to the project:

```bash
cd The-Operators-Last-Shift
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal.

### Production Build

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## 🧪 HTTP 404 Verification

The mandatory technical requirement is a genuine HTTP 404 response for missing URLs.

Test the deployed website:

```bash
curl -I https://YOUR-DOMAIN.com/
```

Expected: `HTTP 200`

Test a missing single-segment route:

```bash
curl -I https://YOUR-DOMAIN.com/nope
```

Expected: `HTTP 404`

Test a nested missing route:

```bash
curl -I https://YOUR-DOMAIN.com/deep/missing/route
```

Expected: `HTTP 404`

Also verify:
- Homepage and existing pages.
- CSS and JavaScript assets.
- Favicon and fonts.
- Direct navigation and page reload.
- Browser DevTools → Network → Doc.
- Mobile responsiveness.
- Keyboard navigation.
- Reduced-motion behavior.

## 🤖 AI Disclosure

AI assistance was used transparently during development.

- **ChatGPT (OpenAI):** Concept development, creative direction, architecture planning, implementation prompts, accessibility planning, and QA guidance.
- **Additional coding AI tools:** Add the actual tools used and describe their contributions before submission.

All AI assistance is disclosed honestly.

## 🎨 Credits & Assets

- Original project concept and visual direction: The Operator's Last Shift.
- Third-party libraries, fonts, icons, and external assets: List the actual resources used here with their respective licenses.
- Custom interface elements: Created for this hackathon project.

No uncredited third-party assets should be included.

## 📡 The Final Message

> "If you can hear this, the station is gone.
>
> But the way home is still open.
>
> I left the light on.
>
> Follow the signal."

**Built with curiosity, creativity, and a little static**

*The station may be gone. The signal remains*

