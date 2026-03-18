# 💼 Portfolio Website - Hoang Giu Tien Nhat

A modern, responsive portfolio website built with **Next.js**, **TypeScript**, and **React**. Features an Apple/iOS-inspired design with smooth animations, dark mode support, and detailed project showcase.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Project Structure](#project-structure)
- [Technology Stack](#technology-stack)
- [Getting Started](#getting-started)
- [Installation & Setup](#installation--setup)
- [Running the Project](#running-the-project)
- [File Structure Explained](#file-structure-explained)
- [Key Components](#key-components)
- [Pages & Routes](#pages--routes)
- [Styling System](#styling-system)
- [Customization](#customization)
- [Deployment](#deployment)

---

## 🎯 Overview

This is a professional portfolio website showcasing:
- **Personal Introduction** with professional summary
- **Project Showcase** with detailed project pages
- **Skills & Technologies** with logos for each technology
- **Education & Background** information
- **Contact Information** and social links

The portfolio demonstrates:
- Full-stack development expertise (Backend · Full-stack · DevOps)
- Cloud-native application development (AWS, Vercel, Fly.io)
- Modern web design principles (Apple/iOS-inspired)
- Advanced React patterns and animations

---

## ✨ Features

### 🎨 Design & UX
- **Apple/iOS-Inspired Design** - Clean, minimal, and elegant interface
- **Dark Mode & Light Mode** - Seamless theme switching with smooth transitions
- **Responsive Design** - Optimized for desktop, tablet, and mobile devices
- **Smooth Animations** - Framer Motion animations throughout the site
- **Curved Background Effects** - Animated flowing curves that react to user scroll
- **Glass Morphism UI** - Modern glass effect cards and components

### 🔧 Functionality
- **Dynamic Project Pages** - Click on any project to see detailed information
- **Project Gallery** - Screenshots and feature demonstrations for each project
- **Technology Stack Display** - Organized tech stack with logos for each technology
- **Skill Filter** - Browse skills by category (Languages, Frameworks, Cloud, Tools)
- **Social Links** - Quick access to GitHub, LinkedIn, and Email
- **Navigation** - Intuitive navigation with clear call-to-action buttons

### ⚡ Performance
- **Optimized Images** - Next.js Image optimization for fast loading
- **Server-Side Rendering** - SSR capability with Next.js
- **Incremental Static Regeneration** - ISR for dynamic content updates
- **Minimal JavaScript Bundle** - Efficient code splitting

---

## 📁 Project Structure

```
portfolio/
├── public/
│   └── images/
│       ├── avata.png              # Profile avatar (120x120)
│       └── im1.png                # Default project/gallery images
│
├── src/
│   ├── app/
│   │   ├── globals.css            # Global design system & themes
│   │   ├── layout.tsx             # Root layout with Navbar & Footer
│   │   ├── page.tsx               # Homepage (hero + CV section)
│   │   ├── page.module.css        # Homepage styles
│   │   │
│   │   ├── projects/
│   │   │   ├── page.tsx           # All projects listing page
│   │   │   ├── page.module.css    # Projects listing styles
│   │   │   └── [id]/
│   │   │       ├── page.tsx       # Dynamic project detail page
│   │   │       └── page.module.css # Project detail styles
│   │   │
│   │   ├── skills/
│   │   │   ├── page.tsx           # Skills showcase page
│   │   │   └── page.module.css    # Skills page styles
│   │   │
│   │   ├── about/
│   │   │   ├── page.tsx           # About page
│   │   │   └── page.module.css    # About page styles
│   │   │
│   │   └── contact/
│   │       ├── page.tsx           # Contact page
│   │       └── page.module.css    # Contact page styles
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx         # Navigation bar
│   │   │   ├── Navbar.module.css  # Navbar styles
│   │   │   ├── Footer.tsx         # Footer component
│   │   │   └── Footer.module.css  # Footer styles
│   │   └── ui/
│   │       ├── ThemeToggle.tsx    # Dark/Light mode toggle
│   │       └── ThemeToggle.module.css # Toggle styles
│   │
│   ├── context/
│   │   └── ThemeContext.tsx       # Theme provider (dark/light mode)
│   │
│   └── data/
│       └── portfolio.ts           # Central data source for all content
│
├── next.config.ts                 # Next.js configuration
├── tsconfig.json                  # TypeScript configuration
├── package.json                   # Dependencies & scripts
├── eslint.config.mjs              # ESLint configuration
└── README.md                      # This file
```

---

## 🛠 Technology Stack

### Frontend Framework
- **Next.js 14+** - React framework for production
- **React 18+** - UI library with hooks
- **TypeScript** - Type-safe JavaScript

### Styling & Animation
- **CSS Modules** - Scoped CSS for components
- **Framer Motion** - Smooth animations and transitions
- **Lucide Icons** - Beautiful SVG icons

### UI/UX Features
- **Dark Mode Support** - Using CSS custom properties and React context
- **Responsive Design** - Mobile-first approach with media queries
- **Glass Morphism** - Modern blur effects using CSS

### Other Dependencies
- **Next/Image** - Optimized image component
- **React Context API** - Theme state management
- **JavaScript Native APIs** - No external CSS frameworks needed

---

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have:
- **Node.js 18.0+** installed ([Download](https://nodejs.org/))
- **npm 9+** or **yarn 8+** (comes with Node.js)
- **Git** for version control
- A code editor (VS Code recommended)

### Verify Installation

```bash
# Check Node.js version
node --version

# Check npm version
npm --version
```

---

## 📦 Installation & Setup

### Step 1: Clone the Repository

```bash
git clone https://github.com/HoangGiuTienNhat/portfolio.git
cd portfolio
```

### Step 2: Install Dependencies

```bash
# Using npm
npm install

# Or using yarn
yarn install

# Or using pnpm
pnpm install
```

This will install all required packages specified in `package.json`.

### Step 3: Verify Installation

```bash
# Check the installed packages
npm list
```

You should see:
- `next` - Next.js framework
- `react` & `react-dom` - React library
- `framer-motion` - Animation library
- `typescript` - Type checker
- `lucide-react` - Icon library

---

## 🎬 Running the Project

### Development Mode

```bash
npm run dev
```

This will:
- Start the development server on `http://localhost:3000`
- Enable hot reload (auto-refresh on code changes)
- Show console errors in the terminal
- Provide TypeScript type checking

**Access the site:**
- Open your browser and go to `http://localhost:3000`
- The page will auto-update when you save files

### Production Build

```bash
# Build for production
npm run build

# Start production server
npm start
```

This will:
- Create an optimized production build
- Run static analysis and optimizations
- Generate the smallest possible bundle
- Serve the site at `http://localhost:3000`

### Preview Production Build

```bash
npm run build
npm run preview
```

### Linting

```bash
# Check for linting errors
npm run lint

# Fix linting errors automatically
npm run lint -- --fix
```

---

## 📂 File Structure Explained

### Core Configuration Files

#### `tsconfig.json`
TypeScript configuration for the project. Ensures type safety across the codebase.

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "jsx": "preserve",
    "paths": {
      "@/*": ["./src/*"]  // Allows @/components import instead of ../../../components
    }
  }
}
```

#### `next.config.ts`
Next.js configuration. Controls image optimization, build settings, etc.

#### `package.json`
Node dependencies and npm scripts:
- `dev` - Start development server
- `build` - Create production build
- `start` - Run production build
- `lint` - Run ESLint

### Source Code Organization

#### `/src/data/portfolio.ts`
**Single source of truth** for all content. Contains:
```typescript
// Personal information
export const personal = {
  name, location, email, github, linkedin, avatarUrl, ...
}

// CV information
export const objective, education, skills, projects, additionalInfo

// Project data structure
interface Project {
  id, title, subtitle, role, period, github, liveUrl,
  imageUrl, gallery, overview, description, techTags,
  techStack, howToRun, highlights
}

// Skill structure
interface SkillItem {
  name: string
  logo: string  // URL to SVG/PNG logo
}
```

#### `/src/app/globals.css`
**Design System** with CSS custom properties (variables):
- Colors (primary, secondary, accent)
- Typography (font sizing, weights)
- Spacing scale
- Shadows, borders, radius values
- Light & dark mode tokens

Example:
```css
:root {
  --bg-primary: #f5f5f7;        /* Light mode background */
  --text-primary: #1d1d1f;      /* Light mode text */
  --accent: #0071e3;            /* Apple blue */
}

:root[data-theme='dark'] {
  --bg-primary: #000000;
  --text-primary: #f5f5f7;
}
```

#### `/src/components/layout/Navbar.tsx`
Navigation component with:
- Logo/Name link to home
- Navigation links (Projects, Skills, About, Contact)
- Dark mode toggle button
- Responsive mobile menu

#### `/src/context/ThemeContext.tsx`
Theme management using React Context:
- Provides dark/light mode toggle
- Persists theme preference to localStorage
- Applies `data-theme` attribute to HTML element

### Page Components

#### `page.tsx` Files
Each page is a client component (`'use client'`) that:
- Imports data from `portfolio.ts`
- Renders content with Framer Motion animations
- Includes back navigation and CTAs
- Follows CSS Module structure for scoped styles

#### Module CSS Files (`.module.css`)
Each page has a corresponding CSS module with:
- Component-specific styles
- Responsive media queries
- Dark mode adjustments via `:root[data-theme='dark']`

---

## 🧩 Key Components

### ThemeProvider Component
Located in `/src/context/ThemeContext.tsx`

**Purpose:** Manages dark/light mode across the entire site

**Features:**
- Reads theme from localStorage
- Applies theme to document root
- Provides useTheme hook to child components
- Smooth transitions between themes

**Usage:**
```tsx
import { useContext } from 'react';
import { ThemeContext } from '@/context/ThemeContext';

export function MyComponent() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  
  return <button onClick={toggleTheme}>Toggle Theme</button>;
}
```

### Navbar Component
Located in `/src/components/layout/Navbar.tsx`

**Features:**
- Sticky positioning at top of page
- 5 main navigation sections
- Mobile-responsive menu
- Active page indicator
- Dark mode toggle

### Project Detail Page
Located in `/src/app/projects/[id]/page.tsx`

**Dynamic Routing:**
- URL: `/projects/[project-id]`
- Example: `/projects/tutorhub`
- Routes to specific project based on project ID

**Content Sections:**
1. Hero section with project image
2. Project highlights
3. Overview paragraph
4. Role and timeline metadata
5. Project gallery
6. Detailed description bullets
7. Technology stack breakdown
8. How to run instructions
9. Related projects links

---

## 📄 Pages & Routes

### Public Routes

| Route | File | Purpose |
|-------|------|---------|
| `/` | `src/app/page.tsx` | Homepage - hero + CV section |
| `/projects` | `src/app/projects/page.tsx` | All projects listing |
| `/projects/[id]` | `src/app/projects/[id]/page.tsx` | Project detail page |
| `/skills` | `src/app/skills/page.tsx` | Skills showcase |
| `/about` | `src/app/about/page.tsx` | About page |
| `/contact` | `src/app/contact/page.tsx` | Contact page |

### Navigation Map

```
Home (/)
├── View Projects → /projects
│   ├── Project Details → /projects/[project-id]
│   │   └── Back to Projects → /projects
│   └── Related Projects → /projects/[project-id]
├── View Skills → /skills
│   └── Back to Home → /
├── Contact Me → /contact
│   └── Back to Home → /
└── CV Section (on homepage)
    ├── "View all skills" → /skills
    ├── "Learn more" (projects) → /projects/[project-id]
    └── "View all projects" → /projects
```

---

## 🎨 Styling System

### Design Tokens (CSS Variables)

All colors and sizing use CSS custom properties defined in `globals.css`:

#### Color Palette
```css
/* Backgrounds */
--bg-primary:      Light mode primary background
--bg-secondary:    Light mode secondary/card background
--text-primary:    Light mode primary text
--text-secondary:  Light mode secondary text

/* Accent Colors */
--accent:          #0071e3 (Apple Blue)
--accent-light:    Lighter shade for backgrounds

/* Borders & Shadows */
--border:          Light border color
--shadow-sm/md/lg: Elevation shadows
```

#### Light Mode (Default)
- Backgrounds: Light grays
- Text: Dark grays and black
- Accent: Apple blue

#### Dark Mode
- Backgrounds: Dark blacks with subtle white tints
- Text: Light whites and grays
- Accent: Bright blue (maintains contrast)

### Responsive Design

#### Breakpoints
```css
/* Mobile First Approach */
@media (max-width: 480px)   /* Small devices */
@media (max-width: 640px)   /* Phones */
@media (max-width: 768px)   /* Tablets */
@media (max-width: 900px)   /* Small laptops */
@media (max-width: 1200px)  /* Large screens */
```

#### Flexible Components
- Grids switch from multi-column to single column
- Text sizing scales with viewport
- Button groups stack vertically on mobile
- Images and cards adjust dimensions

---

## 🔧 Customization

### Changing Personal Information

Edit `/src/data/portfolio.ts`:

```typescript
export const personal = {
  name: "Your Name",
  title: "Your Title",
  location: "Your Location",
  email: "your.email@example.com",
  github: "https://github.com/yourusername",
  linkedin: "https://linkedin.com/in/yourprofile",
  avatarUrl: "/images/avata.png",
};
```

### Adding a New Project

1. Add to `projects` array in `/src/data/portfolio.ts`:

```typescript
{
  id: "project-slug",
  title: "Project Title",
  subtitle: "Short description",
  role: "Your Role",
  period: "Start – End Date",
  github: "https://github.com/...",
  liveUrl: "https://deployed-url.com",
  imageUrl: "/images/project-image.png",
  gallery: [
    { src: "/images/img1.png", alt: "...", caption: "..." },
  ],
  overview: "Project summary...",
  description: ["Point 1", "Point 2", ...],
  highlights: ["Key highlight 1", ...],
  techTags: ["Tech1", "Tech2", ...],
  techStack: {
    backend: ["Java", "Spring Boot"],
    frontend: ["React"],
    database: ["PostgreSQL"],
    cloud: ["AWS EC2"],
    tools: ["Docker", "GitHub"],
  },
  howToRun: ["Step 1", "Step 2", ...],
}
```

2. The project will automatically appear on `/projects` and at `/projects/project-slug`

### Updating Images

Place images in `public/images/`:
- Avatar: `public/images/avata.png` (recommended: 120x120px)
- Project images: `public/images/project-*.png` or jpg
- Gallery images: `public/images/img*.png`

Update URLs in `portfolio.ts` to match your image filenames.

### Changing Theme Colors

Edit the CSS variables in `/src/app/globals.css`:

```css
:root {
  --accent: #your-color;      /* Change accent color */
  --bg-primary: #your-bg;     /* Change primary background */
  --text-primary: #your-text; /* Change text color */
}
```

All components will automatically update.

### Adding New Skills

Edit skills array in `portfolio.ts`:

```typescript
{
  category: "Languages",
  items: [
    { name: "Java", logo: "https://cdn.jsdelivr.net/.../java.svg" },
    { name: "Your Skill", logo: "https://logo-url.svg" },
  ]
}
```

Logo CDN: [DevIcons](https://devicon.dev/) or [SimpleIcons](https://simpleicons.org/)

---

## 🚀 Deployment

### Deploy to Vercel (Recommended)

Vercel is the official Next.js hosting platform:

1. **Push code to GitHub:**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Connect to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel auto-detects Next.js settings
   - Click "Deploy"

3. **Set custom domain (optional):**
   - In Vercel dashboard → Settings → Domains
   - Add your custom domain
   - Update DNS records as instructed

### Deploy to Other Platforms

#### Netlify
```bash
npm run build
# Deploy the .next folder
```

#### Docker
```dockerfile
FROM node:18
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

```bash
docker build -t portfolio .
docker run -p 3000:3000 portfolio
```

---

## 📝 Common Tasks

### Add a new skill
1. Open `/src/data/portfolio.ts`
2. Find the `skills` array
3. Add to appropriate category:
```typescript
{ name: "New Skill", logo: "https://logo-url.svg" }
```

### Update education information
1. Modify `education` object in `/src/data/portfolio.ts`
2. Changes appear on homepage CV section

### Fix broken image links
1. Check image file exists in `public/images/`
2. Verify URL in `portfolio.ts` matches exactly
3. Restart dev server

### Change colors for dark mode
1. Edit dark mode variables in `/src/app/globals.css`
2. Look for `:root[data-theme='dark']` section
3. Modify colors to match your preference

---

## 🐛 Troubleshooting

### Build errors
```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
npm run build
```

### Images not loading
- Ensure files are in `public/images/`
- Check URLs in `portfolio.ts` have correct filenames
- Use relative paths starting with `/images/`

### Theme not persisting
- Check browser localStorage not disabled
- Verify ThemeContext is imported in root layout
- Check for CSS variable definitions in globals.css

### Port 3000 already in use
```bash
# Use different port
npm run dev -- -p 3001
```

---

## 📄 License

This portfolio project is open source and available for personal use and modification.

---

## 🙋 Support & Questions

If you encounter issues or have questions:

1. Check the [Next.js Documentation](https://nextjs.org/docs)
2. Review the project file structure above
3. Check the troubleshooting section
4. Review console errors (F12 → Console tab)

---

## 🎯 Next Steps

After setup, consider:

- [ ] Replace placeholder images with real screenshots
- [ ] Update personal information with your details
- [ ] Add more projects to showcase your work
- [ ] Customize colors and fonts to match your brand
- [ ] Deploy to Vercel or your preferred platform
- [ ] Set up custom domain
- [ ] Test responsiveness on mobile devices
- [ ] Get feedback from friends and colleagues

---

**Last Updated:** March 2026  
**Portfolio Owner:** Hoang Giu Tien Nhat  
**GitHub Repository:** [HoangGiuTienNhat/portfolio](https://github.com/HoangGiuTienNhat/portfolio)

