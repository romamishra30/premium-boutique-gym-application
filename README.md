# Elevation Club - Premium Boutique Fitness Website

A production-ready, multi-page React application for a premium boutique fitness club.

## 🎯 Project Overview

**Business Name:** Elevation Club  
**Tagline:** Elevate Every Rep  
**Type:** Premium Boutique Fitness Club

This website showcases a modern, premium fitness brand with a focus on personalized coaching, state-of-the-art facilities, and community-driven fitness.

## ✨ Features

- **Multi-page Architecture** - Proper React Router implementation (not a single-page scroller)
- **Premium Design** - Dark theme with orange accents, glassmorphism, and subtle animations
- **Fully Responsive** - Optimized for desktop, tablet, and mobile devices
- **Smooth Animations** - Framer Motion for engaging interactions
- **SEO-Friendly** - Semantic HTML and proper meta tags
- **Type-Safe** - Built with TypeScript

## 🗂️ Site Structure

### Pages

1. **Home** (`/`)
   - Hero section
   - About Elevation Club
   - Featured programs preview
   - Membership preview
   - Coaches preview
   - Testimonials
   - Call-to-action

2. **Programs** (`/programs`)
   - Strength Training
   - HIIT
   - Personal Training
   - Yoga & Mobility
   - Functional Fitness
   - Metabolic Conditioning

3. **Membership** (`/membership`)
   - Three pricing tiers (Starter, Performance, Elite)
   - Comparison table
   - Member benefits
   - FAQ

4. **Coaches** (`/coaches`)
   - Professional coach profiles
   - Specializations and certifications
   - Experience and achievements
   - Coaching philosophy

5. **Gallery** (`/gallery`)
   - Masonry-style photo gallery
   - Facility images
   - Training sessions
   - Community photos

6. **Contact** (`/contact`)
   - Contact form
   - Business hours
   - Location information
   - Social media links

7. **Book Trial** (`/book-trial`)
   - Trial session booking form
   - Success state with animation
   - What to expect information

## 🎨 Design System

### Color Palette

- **Background:** `#080808`
- **Surface:** `#121212`
- **Cards:** `#1A1A1A`
- **Primary (Orange):** `#FF6A00`
- **Accent (Cyan):** `#00E5FF`
- **Text:** `#FFFFFF`
- **Muted:** `#A3A3A3`

### Design Principles

- Minimal luxury aesthetic
- Large, bold typography
- Premium glassmorphism cards
- Soft orange glow effects
- Subtle, purposeful animations
- Generous white space
- High-quality imagery

## 🛠️ Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS 4** - Styling
- **React Router DOM** - Navigation
- **Framer Motion** - Animations
- **Lucide React** - Icons

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.tsx          # Floating glassmorphism navbar
│   ├── Footer.tsx          # Site footer with links
│   ├── Button.tsx          # Reusable button component
│   ├── Card.tsx            # Premium card component
│   ├── SectionHeading.tsx  # Consistent section titles
│   └── PageHero.tsx        # Hero sections for pages
├── pages/
│   ├── Home.tsx
│   ├── Programs.tsx
│   ├── Membership.tsx
│   ├── Coaches.tsx
│   ├── Gallery.tsx
│   ├── Contact.tsx
│   └── BookTrial.tsx
├── App.tsx                 # Router configuration
├── main.tsx               # App entry point
└── index.css              # Global styles
```

## 🚀 Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview

```bash
npm run preview
```

## 🎯 Key Components

### Navbar
- Sticky floating design
- Glassmorphism effect
- Mobile responsive menu
- Active route highlighting

### Cards
- Consistent styling
- Hover animations
- Optional gradient backgrounds
- Border glow effects

### Buttons
- Multiple variants (primary, secondary, outline)
- Size options (sm, md, lg)
- Router link integration
- Smooth hover effects

## 💡 Design Inspiration

The design takes inspiration from premium fitness brands and minimal luxury aesthetics:
- Nike
- Apple
- WHOOP
- Gymshark
- Technogym

## 📱 Responsive Design

- **Mobile First** approach
- Breakpoints: sm, md, lg, xl
- Touch-friendly interactions
- Optimized images
- No horizontal scroll

## ⚡ Performance

- Lazy loading components
- Optimized images
- Minimal dependencies
- Production build < 500KB gzipped
- Smooth 60fps animations

## 🎨 Custom Features

- **Scroll to top** on route change
- **Form validation** on trial booking
- **Success animations** on form submission
- **Glassmorphism effects** throughout
- **Orange glow** on interactive elements

## 📄 License

This is a portfolio project created for demonstration purposes.

---

**Built with 💪 for Elevation Club**
