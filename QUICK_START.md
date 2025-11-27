# 🚀 Quick Start Guide

## Step 1: Start the Development Server

Open your terminal in this folder and run:

```bash
npm run dev
```

The website will open at: **http://localhost:5173**

## Step 2: Replace Photos with Your Girlfriend's Pictures

### Option A: Use Online Photos
1. Upload your photos to an image hosting service (Imgur, Google Photos, Cloudinary, etc.)
2. Get the direct image URLs
3. Open `src/components/PhotoGallery.tsx`
4. Replace the URLs in the `photos` array (lines 9-40)

### Option B: Use Local Photos
1. Create a folder: `public/photos/`
2. Copy your girlfriend's photos into that folder
3. Open `src/components/PhotoGallery.tsx`
4. Update the URLs to: `/photos/your-image-name.jpg`

Example:
```typescript
const photos = [
  {
    id: 1,
    url: '/photos/photo1.jpg',  // Your local photo
    caption: 'Your beautiful smile',
  },
  {
    id: 2,
    url: '/photos/photo2.jpg',
    caption: 'That amazing day we spent together',
  },
  // Add as many as you want!
]
```

## Step 3: Customize the Messages

### Change the Hero Title
Open `src/components/Hero.tsx` (line 22)
```typescript
To My Beautiful Love  // Change this to her name or nickname
```

### Edit the Love Letter
Open `src/components/LoveMessage.tsx` (lines 28-38)
Write your own heartfelt message!

### Update Photo Captions
In `src/components/PhotoGallery.tsx`, write personal captions for each photo

## Step 4: Build for Deployment

When you're ready to share it:

```bash
npm run build
```

This creates a `dist` folder with all the static files.

## Step 5: Deploy & Share

### Easiest Way - Netlify Drop:
1. Go to https://app.netlify.com/drop
2. Drag and drop your `dist` folder
3. Get your live URL instantly!
4. Share the link with your girlfriend! 💕

### Alternative - Vercel:
```bash
npm i -g vercel
vercel
```

## 🎨 Quick Customization Tips

### Change Colors
Edit `src/index.css` line 6:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
/* Try: #ff6b9d, #ffc3a0, #ff9a9e, #fad0c4 for pink tones */
```

### Add More Photos
Just add more objects to the `photos` array in `PhotoGallery.tsx`

### Change Animations
Adjust the `duration` and `delay` values in the component files

## 💡 Pro Tips

1. **Photo Quality**: Use photos at least 800px wide for best results
2. **File Size**: Compress large photos to load faster (use tinypng.com)
3. **Mobile Test**: Check how it looks on your phone before sharing
4. **Personal Touch**: Add specific memories in the captions
5. **Surprise Factor**: Send her the link at a special moment!

## ❤️ Ready to Surprise Her?

Once you've customized everything:
1. Build the site: `npm run build`
2. Deploy to Netlify/Vercel
3. Share the link with your girlfriend
4. Watch her reaction! 😊

---

**Need Help?** Check the main README.md for more detailed instructions.
