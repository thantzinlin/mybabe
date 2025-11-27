# 💕 Romantic Photo Gallery Website

A beautiful, modern static website to showcase your girlfriend's photos with stunning animations and romantic design.

## 🌟 Features

- **Beautiful Hero Section** with animated gradient text
- **Romantic Love Message** section with glass-morphism design
- **Photo Gallery** with hover effects and lightbox view
- **Floating Hearts Animation** in the background
- **Fully Responsive** design that works on all devices
- **Modern Tech Stack** using React, TypeScript, Vite, and Framer Motion

## 🚀 Getting Started

### Development Mode

Run the website locally:

```bash
npm run dev
```

Then open your browser to `http://localhost:5173`

### Build for Production

Create a static build ready for deployment:

```bash
npm run build
```

The static files will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## 📸 Adding Your Own Photos

1. Open `src/components/PhotoGallery.tsx`
2. Replace the photo URLs in the `photos` array with your own images
3. You can use:
   - Local images: Place them in the `public` folder and reference as `/image.jpg`
   - Online images: Use direct URLs from image hosting services
   - Cloud storage: Upload to services like Cloudinary, Imgur, or Google Photos

Example:
```typescript
const photos = [
  {
    id: 1,
    url: '/photos/photo1.jpg', // Local image in public/photos/
    caption: 'Your custom caption here',
  },
  // Add more photos...
]
```

## 🎨 Customization

### Change Colors
Edit the gradient colors in `src/index.css` and component CSS files.

### Modify Text
- Hero title: `src/components/Hero.tsx`
- Love message: `src/components/LoveMessage.tsx`
- Photo captions: `src/components/PhotoGallery.tsx`

### Adjust Animations
Modify the Framer Motion animation properties in each component file.

## 🌐 Deployment Options

### Option 1: Netlify (Recommended)
1. Build the project: `npm run build`
2. Drag and drop the `dist` folder to [Netlify Drop](https://app.netlify.com/drop)
3. Get your live URL instantly!

### Option 2: Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

### Option 3: GitHub Pages
1. Build: `npm run build`
2. Push the `dist` folder to a `gh-pages` branch
3. Enable GitHub Pages in repository settings

### Option 4: Any Static Host
Just upload the contents of the `dist` folder to any static hosting service.

## 💝 Tips for the Best Experience

1. Use high-quality photos (at least 1000px wide)
2. Keep photo file sizes reasonable (compress if needed)
3. Write heartfelt, personal captions
4. Test on mobile devices before sharing
5. Consider adding more photos to make it extra special!

## 🛠️ Technologies Used

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Fast build tool
- **Framer Motion** - Smooth animations
- **Heroicons** - Beautiful icons
- **CSS3** - Modern styling with gradients and glass-morphism

## ❤️ Made with Love

This website was created to celebrate your special relationship. Enjoy surprising your girlfriend!

---

**Note:** Remember to replace the sample photos with your actual photos before deploying!
