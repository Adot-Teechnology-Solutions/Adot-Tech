# Adot Technology Solutions

> **"Engineering the Foundation of Your Success"**

An award-winning website for Adot Technology Solutions, blending high-end technical complexity with nurturing, foundational reliability. Built with a "Bio-Digital" aesthetic—organic shapes, fluid transitions, and a sense of growth and protection.

## 🌟 The Brand Philosophy

**"Adot" means "Mom"** in Amharic — this is the soul of the company. The website reflects this by combining sophisticated technology with the nurturing care of a mother. It is "Technology with a Pulse."

## ✨ Features

### Visual Experience
- **Three.js "Nurture Core"** - Interactive 3D particle system representing the mother/foundation concept
- **Glassmorphism Design** - Modern glass-like UI elements with blur effects
- **Bio-Digital Aesthetic** - Organic shapes paired with technical precision
- **Soft-Brutalism** - High-contrast layouts with rounded, nurturing UI elements
- **Aurora Backgrounds** - Dynamic gradient animations

### Interactions
- **Custom Cursor** - Reactive cursor that responds to interactive elements
- **Smooth Scrolling** - Lenis-powered butter-smooth scroll experience
- **GSAP Animations** - High-performance timeline animations
- **Framer Motion** - Scroll-triggered reveals and micro-interactions
- **Soundscape Toggle** - Ambient tech sounds using Web Audio API

### Sections
- **Hero "Nurture" Canvas** - Particles forming protective patterns on interaction
- **Principles of Care** - Philosophy section with the "Adot/Mom" meaning
- **Bento-Grid Services** - Interactive service modules with unique hover states
- **System Lifecycle** - Interactive methodology timeline
- **Contact Form** - Beautiful form with submission animations

## 🛠 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **3D Engine**: Three.js / React Three Fiber / Drei
- **Animations**: GSAP + ScrollTrigger, Framer Motion
- **Smooth Scroll**: Lenis
- **Styling**: Tailwind CSS 4
- **Language**: TypeScript

## 🎨 Design System

### Color Palette

| Name | Primary Use | Hex |
|------|-------------|-----|
| Midnight | Backgrounds | `#0a1929` - `#102a43` |
| Silk | Text | `#f4f5f7` - `#9ca3af` |
| Radiant (Gold) | Accents | `#fbbf24` |
| Nurture (Purple) | Secondary | `#d946ef` |
| Growth (Green) | Tertiary | `#10b981` |

### Typography

- **Display**: Space Grotesk - Headlines and titles
- **Body**: Outfit - Body text and descriptions
- **Mono**: JetBrains Mono - Code and technical elements

### Fluid Typography Scale
Uses CSS `clamp()` for responsive text sizing without breakpoints.

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### Development

```bash
# Run with turbo (faster)
npm run dev --turbo

# Lint code
npm run lint
```

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css      # Global styles & Tailwind
│   ├── layout.tsx       # Root layout with providers
│   └── page.tsx         # Main page composition
├── components/
│   ├── layout/
│   │   ├── Navigation.tsx
│   │   └── Footer.tsx
│   ├── providers/
│   │   └── SmoothScrollProvider.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── Philosophy.tsx
│   │   ├── Services.tsx
│   │   ├── Methodology.tsx
│   │   ├── Clients.tsx
│   │   ├── About.tsx
│   │   └── Contact.tsx
│   ├── three/
│   │   ├── NurtureCore.tsx   # Main 3D hero component
│   │   └── ParticleField.tsx # Chaos-to-order particles
│   └── ui/
│       ├── CustomCursor.tsx
│       ├── NoiseOverlay.tsx
│       ├── SoundscapeToggle.tsx
│       ├── PageTransition.tsx
│       └── AnimatedText.tsx
```

## 🎯 Performance Goals

- **Lighthouse Score**: 100/100 target
- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1
- **Time to Interactive**: < 3.5s

### Optimizations Applied
- Dynamic imports for Three.js components (SSR disabled)
- Responsive image optimization
- Font subsetting and preloading
- CSS containment for complex animations
- Reduced motion support for accessibility

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support
- Reduced motion preferences respected
- High contrast color ratios
- Focus indicators

## 📜 Content Philosophy

### Authority-Driven Micro-copy

The website uses terminology that conveys expertise and reliability:
- **Digital Guardianship** - Security and protection
- **Nurturing Innovation** - Growth and development
- **Foundational Architecture** - Structural integrity
- **Adaptive Engineering** - Flexibility and evolution
- **Digital Sovereignty** - Independence and control

## 🤝 Contributing

This is a custom client project. For inquiries, contact Adot Technology Solutions.

## 📄 License

Copyright © 2025 Adot Technology Solutions. All rights reserved.

---

**Built with 💛 by Adot Technology Solutions**

*"We nurture your ideas from infancy to enterprise scale."*
