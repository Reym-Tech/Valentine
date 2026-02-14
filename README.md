# 💝 Our Memories - Valentine's Day Photo Gallery

A beautiful, responsive, and professional photo gallery to cherish special moments. Built with React, TypeScript, and Tailwind CSS using clean architecture principles.

## ✨ Features

- **Responsive Design**: Perfect on mobile, tablet, and desktop
- **Photo Categories**: Filter by playful, cute, romantic, or fun
- **Favorites**: Mark your favorite moments with a heart
- **Fullscreen Viewer**: View photos in a beautiful lightbox
- **Keyboard Navigation**: Use arrow keys to browse photos
- **Mobile-First**: Optimized for mobile devices
- **Professional Design**: Clean and modern UI without childish elements
- **Well-Documented Code**: Learn React fundamentals from well-commented source

## 🚀 Quick Start

### Prerequisites
- Node.js (v16+)
- npm or yarn

### Installation

```bash
# Clone or download the project
cd Valentine

# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:5173 in your browser
```

### Build for Production

```bash
npm run build
```

## 📁 Project Structure

```
Valentine/
├── src/
│   ├── domain/          # Core data models
│   ├── application/     # Business logic
│   ├── presentation/    # React components and views
│   └── infrastructure/  # Utils and hooks
├── index.html           # Entry point HTML
├── package.json         # Dependencies
└── GUIDE.md            # Complete learning guide
```

## 🎯 Understanding the Project

This project teaches Clean Architecture and MVC patterns:

- **Domain**: Where data models live (independent of frameworks)
- **Application**: Business logic and operations (controllers)
- **Presentation**: React components and UIs
- **Infrastructure**: Utilities, hooks, and helpers

Read GUIDE.md for detailed explanations of every file and concept.

## 📸 Customization

### Add Your Photos

Edit `src/application/controllers.ts` and modify the `initializeGallery()` function. Replace the sample URLs with your own image URLs.

### Change Colors

Modify `tailwind.config.js` to customize the color scheme.

### Change Categories

Edit `src/infrastructure/utils/helpers.ts` to add or modify photo categories.

## 🔧 Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **Lucide React** - Beautiful SVG icons

## 📱 Browser Support

- Chrome/Edge 88+
- Firefox 78+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🎨 Design Philosophy

- **Professional**: Clean, modern design without childish elements
- **Mobile-First**: Designed for mobile, scales up to desktop
- **Playful**: Fun interactions and animations while remaining professional
- **Responsive**: Works beautifully at all screen sizes

## 📖 Learning Resources

All code is extensively commented to teach React fundamentals:
- Component structure and composition
- React hooks (useState, useEffect, useCallback)
- TypeScript interfaces and types
- State management patterns
- Responsive design with Tailwind
- Clean architecture principles

## 🚢 Deployment

Deploy easily to:
- **Netlify**: Push to GitHub, auto-deploys
- **Vercel**: Import from GitHub, auto-configured
- **GitHub Pages**: `npm run build` and upload `dist/` folder

## 🤝 Contributing

Feel free to extend this project with:
- Backend API integration
- User authentication
- Photo upload feature
- Comments and ratings
- Slideshow mode
- Social sharing

## 📝 License

MIT - Feel free to use for personal projects

## 💪 Built with Care

Made with love for special moments. Perfect for Valentine's Day, anniversaries, or any special occasion!

---

For detailed explanations of architecture, file structure, and learning resources, see GUIDE.md