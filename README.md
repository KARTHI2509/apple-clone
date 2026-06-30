# Apple Homepage Clone

A high-fidelity web replication of the official [apple.com](https://www.apple.com/) homepage, built with modern front-end layout styling, fluid transitions, and responsive navigation controls.

## Features

- **Centered Multi-Item Carousel:** Fully responsive layout displaying centered TV+ slides with previews of adjacent slides at the viewport edges. Integrated with active progress timers and play/pause controls.
- **Glassmorphic Dropdowns & Overlays:** Navigation dropdown flyouts and search overlays utilizing frosted-glass styling (`backdrop-filter: blur(20px) saturate(180%)`).
- **Responsive Mobile Navigation:** Reconstructed header that scales elegantly on mobile with custom SVG morphing hamburger icons and collapsible search panels.
- **Scroll-Driven Entrance Transitions:** Clean entry transitions for heroes and grid promotional tiles using intersection observers.
- **Official Redirect Links:** Interactive navigation links and CTA buttons contextually linked to official product destinations.

## Tech Stack

- **Core:** HTML5, Vanilla CSS3 (Custom Variables, Flexbox, Grid), JavaScript (ES6)
- **Tooling:** Vite, npm

## Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```
