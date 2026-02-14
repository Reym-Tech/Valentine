# Quick Start Guide - Valentine Gallery

## Installation & Running

```bash
# Install dependencies (already done)
npm install

# Start development server
npm run dev

# Open in browser: http://localhost:5173
```

## First Things to Know

### 1. Where to Put Your Photos

Open `src/application/controllers.ts` and find the `initializeGallery()` function around line 30. This is where sample photos are defined:

```typescript
const samplePhotos: Photo[] = [
  {
    id: '1',
    url: 'https://your-image-url.jpg',  // Replace this line
    title: 'Your Photo Title',
    category: 'playful',  // or 'cute', 'romantic', 'fun'
    uploadedAt: new Date('2024-02-14'),
    isFavorite: false,
  },
  // Add more photos here...
];
```

### 2. Where to Get Image URLs

You can host images on any of these free services:
- **Google Photos**: Share album, copy image URL
- **Imgur**: Upload and get direct URL
- **Cloudinary**: Free tier with good features
- **Direct file upload**: Save to your own server or GitHub Pages

### 3. Understanding the Features

| Feature | How It Works |
|---------|-------------|
| **Category Filter** | Click buttons at top to filter by category |
| **Favorite Toggle** | Click heart icon on photo to favorite |
| **Click Photo** | Clicks a photo to open fullscreen lightbox |
| **Navigation** | Arrow keys or buttons in lightbox to browse |
| **Close Lightbox** | Press ESC or click X button |

### 4. Building for Production

```bash
# Creates optimized build in 'dist' folder
npm run build

# Preview production build locally
npm run preview
```

## File Guide for Quick Edits

| File | What to Edit | Example |
|------|------------|---------|
| `src/application/controllers.ts` | Add/modify photos | Replace sample URLs |
| `tailwind.config.js` | Change colors | Modify color scheme |
| `src/infrastructure/utils/helpers.ts` | Add categories | Add new photo types |
| `src/presentation/views/Gallery.tsx` | Change header text | Change "Our Memories" text |

## Common Customizations

### Change the Header Title

In `src/presentation/views/Gallery.tsx` (around line 35):

```tsx
<h1 className="text-4xl font-bold text-gray-900 mb-1">
  Our Memories  {/* Change this text */}
</h1>
```

### Change Color Theme

Edit `tailwind.config.js` colors section, or use Tailwind's built-in colors in components:

```tsx
// Example: Change gradient color on filter buttons
<div className="bg-gradient-to-r from-blue-500 to-purple-500">
  {/* ... */}
</div>
```

### Add New Photo Category

1. Edit `src/domain/models.ts` — Add to `Photo['category']` type:
   ```typescript
   category: 'playful' | 'cute' | 'romantic' | 'fun' | 'candid';  // Add 'candid'
   ```

2. Edit `src/infrastructure/utils/helpers.ts` — Add to helper functions:
   ```typescript
   candid: 'Candid',  // Add this line
   candid: 'bg-teal-100 text-teal-800',  // Add this too
   ```

3. Use it:
   ```typescript
   {
     id: '5',
     title: 'Candid Moment',
     category: 'candid',
     // ...
   }
   ```

## Deployment Steps

### To Netlify (Easiest)

1. Push to GitHub
2. Connect repo on [netlify.com](https://netlify.com)
3. Auto-deploys on push!

### To Vercel

1. Push to GitHub
2. Import on [vercel.com](https://vercel.com)
3. Auto-detects Vite config
4. Deploy immediately!

### To GitHub Pages

1. `npm run build`
2. Upload `dist/` folder contents to GitHub Pages
3. Enable Pages in repo settings

## Troubleshooting

**Q: Dev server won't start**
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

**Q: Images not showing**
- Check image URL is valid
- Try opening URL in new tab
- Ensure CORS is enabled on image host

**Q: Styles look weird**
- Clear browser cache (Ctrl+Shift+Delete)
- Restart dev server
- Check `src/index.css` is imported in `src/main.tsx`

**Q: TypeScript errors on build**
- Run `npm run build` to see full errors
- Check all path imports use correct aliases

## Next Steps After Setup

1. ✅ Replace sample photos with your images
2. ✅ Change header text to something personal
3. ✅ Customize colors to match your style
4. ✅ Deploy to Netlify/Vercel
5. ✅ Share link with your girlfriend!

## Need More Help?

- **Understanding architecture**: See `ARCHITECTURE.md`
- **Learning fundamentals**: See `GUIDE.md`
- **Project info**: See `README.md`
- **Code comments**: Every file has detailed comments explaining purpose

## Pro Tips

1. **Mobile testing**: Open in phone browser to see responsive design
2. **Fast iteration**: Dev server auto-reloads (hot reload)
3. **Icons**: Change from lucide-react [icon library](https://lucide.dev)
4. **Animations**: Add to animations in `tailwind.config.js`
5. **Keyboard friendly**: All features work with keyboard

---

That's it! You now have everything you need to create a beautiful Valentine's gallery. Have fun! 💝
