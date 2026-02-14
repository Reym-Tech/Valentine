# Valentine Gallery - Complete Learning Guide

Welcome! This project is designed to teach you modern React development with clean architecture principles. Below is a comprehensive guide explaining everything.

## Table of Contents

1. [Project Overview](#project-overview)
2. [Architecture Pattern](#architecture-pattern)
3. [File Structure](#file-structure)
4. [Technology Stack](#technology-stack)
5. [How to Run](#how-to-run)
6. [Key Concepts Explained](#key-concepts-explained)
7. [Data Flow](#data-flow)
8. [Adding Your Own Photos](#adding-your-own-photos)

---

## Project Overview

**Our Memories** is a Valentine's Day photo gallery built with React and TypeScript. It's designed to be:

- **Playful yet professional**: Clean UI without childish elements
- **Mobile-responsive**: Works beautifully on phones, tablets, and desktops
- **Feature-rich**: Filter photos, mark favorites, view in fullscreen
- **Well-architected**: Clean code that's easy to maintain and extend

The project uses no backend because we're storing photos locally (they're embedded as URLs). In a real app, you'd connect this to a backend for persistent storage.

---

## Architecture Pattern

This project uses **Clean Architecture** combined with **MVC (Model-View-Controller)** principles. It's organized in layers, with each layer having a specific responsibility:

### Layer 1: Domain (Core Business Logic)
- **Location**: `src/domain/`
- **Responsibility**: Define data models and interfaces
- **Independence**: Doesn't depend on any framework or library
- **Files**:
  - `models.ts` - TypeScript interfaces for Photo and GalleryState

**Why this matters**: If we ever switch from React to Vue or Angular, the domain models stay the same.

### Layer 2: Application (Business Operations)
- **Location**: `src/application/`
- **Responsibility**: Business logic (Controller in MVC)
- **Examples**: Filter photos, toggle favorites, manage state changes
- **Files**:
  - `controllers.ts` - GalleryController with all business operations

**Why this matters**: All logic is centralized, making it easy to test and understand what operations the app supports.

### Layer 3: Infrastructure (Utilities & Helpers)
- **Location**: `src/infrastructure/`
- **Responsibility**: Reusable tools and utilities
- **Subdivisions**:
  - `utils/` - Helper functions (date formatting, color mapping)
  - `hooks/` - Custom React hooks (state management)

**Why this matters**: Common functionality is extracted, preventing code duplication.

### Layer 4: Presentation (User Interface)
- **Location**: `src/presentation/`
- **Responsibility**: React components and views
- **Subdivisions**:
  - `components/` - Reusable UI components (PhotoCard, PhotoLightbox, CategoryFilter)
  - `views/` - Page-level components (Gallery)

**Why this matters**: UI is separate from logic, making components reusable and testable.

---

## File Structure

```
Valentine/
├── src/
│   ├── domain/
│   │   └── models.ts              # Data models and interfaces
│   │
│   ├── application/
│   │   └── controllers.ts         # Business logic and operations
│   │
│   ├── presentation/
│   │   ├── components/            # Reusable UI components
│   │   │   ├── PhotoCard.tsx      # Photo thumbnail component
│   │   │   ├── PhotoLightbox.tsx  # Fullscreen photo viewer
│   │   │   ├── CategoryFilter.tsx # Filter buttons
│   │   │   └── index.ts           # Component exports
│   │   │
│   │   └── views/
│   │       └── Gallery.tsx        # Main gallery page
│   │
│   ├── infrastructure/
│   │   ├── utils/
│   │   │   └── helpers.ts         # Utility functions
│   │   │
│   │   └── hooks/
│   │       └── useGallery.ts      # Custom React hook for state
│   │
│   ├── App.tsx                    # Root component
│   ├── main.tsx                   # Entry point
│   └── index.css                  # Global styles
│
├── index.html                     # HTML entry point
├── package.json                   # Project dependencies
├── tsconfig.json                  # TypeScript configuration
├── vite.config.ts                 # Vite build configuration
├── tailwind.config.js             # Tailwind CSS configuration
└── postcss.config.js              # PostCSS configuration
```

---

## Technology Stack

### Why Each Technology?

| Technology | Purpose | Why We Use It |
|-----------|---------|--------------|
| **React** | UI Framework | Component-based, reusable, industry standard |
| **TypeScript** | Type Safety | Catches errors before runtime, improves IDE support |
| **Vite** | Build Tool | Fast development, optimized production builds |
| **Tailwind CSS** | Styling | Utility-first approach, responsive design, no custom CSS needed |
| **Lucide React** | Icons | Lightweight, customizable SVG icons |

### No Backend?
Correct! This is a **frontend-only** application because:
- Photos are stored as URLs (you can replace with your own image URLs)
- No user accounts or authentication needed
- No persistent database required
- Simpler to deploy and maintain

For a real app with user uploads, you'd add a backend (Node.js + Express, Firebase, etc.).

---

## How to Run

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server (with hot reload)
npm run dev

# Open in browser: http://localhost:5173
```

### Building for Production

```bash
# Create optimized build
npm run build

# Preview production build
npm run preview
```

---

## Key Concepts Explained

### 1. Component vs View

**Component**: Small, reusable UI piece
```tsx
// Example: PhotoCard
// Takes photos and callbacks as props
// Used in many places throughout the app
<PhotoCard 
  photo={photo}
  onSelect={handleSelect}
  onToggleFavorite={handleFavorite}
/>
```

**View**: A page or screen combining multiple components
```tsx
// Example: Gallery view
// Orchestrates components and manages overall layout
// Uses custom hook for state
```

### 2. Props vs State

**Props**: Data passed FROM parent TO child (immutable)
```tsx
interface PhotoCardProps {
  photo: Photo;           // Prop from parent
  onSelect: (id: string) => void;  // Callback function
}
```

**State**: Data managed BY a component/hook (mutable)
```tsx
const [state, setState] = useState<GalleryState>(initialState);
```

### 3. Hooks

**What are hooks?** Functions that let React components use state and other features.

**Common hooks in this project**:
- `useState()` - Manage component state
- `useEffect()` - Run side effects (like keyboard listeners)
- `useCallback()` - Memoize functions to prevent unnecessary renders
- Custom `useGallery()` - Our custom hook that combines all gallery logic

### 4. TypeScript Interfaces

**Purpose**: Define the shape of data (what properties an object must have)

```tsx
interface Photo {
  id: string;
  url: string;
  title: string;
  category: 'playful' | 'cute' | 'romantic' | 'fun';
  uploadedAt: Date;
  isFavorite: boolean;
}
```

Benefits:
- IDE autocomplete: Know what properties are available
- Type checking: Catch errors before runtime
- Self-documenting: Code structure is clear

### 5. Path Aliases

Instead of: `import { PhotoCard } from '../../../components/PhotoCard'`
We use: `import { PhotoCard } from '@components'`

Configured in `tsconfig.json` and `vite.config.ts`:
```json
"paths": {
  "@components/*": ["src/presentation/components/*"],
  "@models/*": ["src/domain/models/*"]
}
```

Benefits:
- Cleaner, shorter imports
- Easy refactoring (move files without breaking imports)
- Better readability

---

## Data Flow

Understanding how data flows through the app is crucial:

### Step 1: User Interaction
```
User clicks on a photo thumbnail
      ↓
PhotoCard component detects click
      ↓
Calls onSelect() callback
```

### Step 2: State Update
```
onSelect() callback is selectPhoto() from useGallery hook
      ↓
setState() updates selectedPhotoId
      ↓
React re-renders components with new state
```

### Step 3: Component Re-render
```
Gallery view re-renders with new state
      ↓
selectedPhoto is now not null
      ↓
PhotoLightbox component is rendered
      ↓
User sees fullscreen photo view
```

### Step 4: Keyboard Navigation
```
User presses ArrowRight key
      ↓
PhotoLightbox detects keydown event
      ↓
Calls onNextPhoto() callback
      ↓
setState() updates selectedPhoto
      ↓
Lightbox shows next photo
```

---

## Adding Your Own Photos

### Method 1: Replace Sample Photo URLs

Edit `src/application/controllers.ts` and modify the `initializeGallery()` function:

```tsx
// Current sample:
{
  id: '1',
  url: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=500&h=500&fit=crop',
  title: 'Perfect Smile',
  category: 'cute',
  uploadedAt: new Date('2024-02-01'),
  isFavorite: true,
}

// Replace with your photo:
{
  id: '1',
  url: 'https://your-image-hosting.com/your-photo.jpg',
  title: 'Your Custom Title',
  category: 'playful',
  uploadedAt: new Date('2024-02-14'),
  isFavorite: false,
}
```

**Where to host photos**:
- **Cloud Storage**: Google Photos, Dropbox, OneDrive
- **Image Hosting**: Imgur, imgix, Cloudinary (free tier)
- **Your own server**: If you have web hosting

### Method 2: Add an Upload Feature (Advanced)

To allow users to upload photos:

1. Modify `src/presentation/views/Gallery.tsx` to add an upload button
2. Create `src/presentation/components/UploadForm.tsx`
3. Use HTML5 File API to read images
4. Convert to Base64 or upload to cloud storage
5. Call `addPhoto()` action from the hook

### Photo Categories

Choose appropriate categories for each photo:
- **playful**: Funny, joking, lighthearted moments
- **cute**: Sweet, adorable, affectionate photos
- **romantic**: Intimate, loving, romantic moments
- **fun**: Energetic, joyful, happy times

---

## Customization Guide

### Changing Colors

Tailwind colors are defined in `tailwind.config.js`:

```js
colors: {
  burgundy: {
    50: '#fdf8f7',
    600: '#8b3a3a',
    800: '#5c2424',
  },
}
```

Modify these to match your preferences.

### Changing Animations

Add/modify animations in `tailwind.config.js`:

```js
animation: {
  fadeIn: 'fadeIn 0.5s ease-in-out',
  slideUp: 'slideUp 0.6s ease-out',
}
```

### Changing Filter Categories

Edit `src/infrastructure/utils/helpers.ts`:

```tsx
export const getCategoryLabel = (category) => {
  const labels: Record<string, string> = {
    all: 'All Photos',
    playful: 'Funny',    // Change label
    cute: 'Adorable',
    romantic: 'Love',
    fun: 'Memories',
  };
}
```

---

## Deployment

### Deploy to Netlify (Easiest)

1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Select your GitHub repo
5. Set build command: `npm run build`
6. Set publish directory: `dist`
7. Deploy!

### Deploy to Vercel

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your GitHub project
4. Vercel auto-detects Vite config
5. Click Deploy!

---

## Learning Outcomes

After understanding this project, you'll know:

✅ How to structure a React app with Clean Architecture
✅ How React hooks work (useState, useEffect, useCallback)
✅ TypeScript basics and interfaces
✅ Component composition and reusability
✅ Responsive design with Tailwind CSS
✅ How to organize code for maintainability
✅ MVC pattern implementation
✅ Data flow in React applications

---

## Next Steps

To extend this project:

1. **Add Backend**: Connect to Firebase/Supabase for cloud storage
2. **Add Authentication**: Only show gallery to specific user
3. **Add Comments**: Let users comment on photos
4. **Add Sharing**: Generate shareable links
5. **Add Tags**: Organize photos with custom tags
6. **Add Slideshow**: Auto-play photo rotation

---

## Troubleshooting

**Q: Black screen when I run `npm run dev`**
A: Check that all dependencies installed correctly: `rm -rf node_modules && npm install`

**Q: Images not loading**
A: Check that image URLs are valid and CORS-enabled

**Q: Styles not showing**
A: Make sure you have `src/index.css` imported in `src/main.tsx`

---

## Important Principles to Remember

1. **Separation of Concerns**: Each file/layer has one responsibility
2. **DRY (Don't Repeat Yourself)**: Reuse code through components and utilities
3. **Type Safety**: Use TypeScript to catch errors early
4. **Responsive Design**: Test on mobile, tablet, and desktop
5. **Performance**: Use memoization (useCallback) for expensive operations
6. **Accessibility**: Use semantic HTML and aria labels

---

This guide should give you everything you need to understand and extend this project. Good luck, and enjoy building! 💝
