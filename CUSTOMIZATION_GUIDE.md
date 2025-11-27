# 🎨 Customization Guide - What to Edit

## 📝 Text Content to Personalize

### 1. Hero Title (Main Landing Text)
**File:** `src/components/Hero.tsx`  
**Line:** 22

```typescript
To My Beautiful Love
```
👉 Change to: Her name, nickname, or a romantic phrase

---

### 2. Hero Subtitle
**File:** `src/components/Hero.tsx`  
**Lines:** 31-32

```typescript
<p>Every moment with you is a treasure</p>
<p className="subtitle-small">Here are some of my favorite memories with you</p>
```
👉 Add your own romantic subtitle

---

### 3. Love Letter Message
**File:** `src/components/LoveMessage.tsx`  
**Lines:** 28-38

```typescript
<p>
  Every day with you feels like a beautiful dream. Your smile lights up my world,
  and your laughter is the sweetest melody I've ever heard.
</p>
<p>
  These photos capture just a fraction of the joy you bring into my life.
  Each moment with you is precious, and I cherish every single one.
</p>
<p className="message-signature">
  Forever yours ❤️
</p>
```
👉 Write your own heartfelt message here

---

### 4. Gallery Title
**File:** `src/components/PhotoGallery.tsx`  
**Lines:** 47-48

```typescript
<h2>Our Beautiful Moments</h2>
<p>Click on any photo to see it larger</p>
```
👉 Customize the gallery heading

---

## 📸 Photos to Replace

### Add Your Girlfriend's Photos
**File:** `src/components/PhotoGallery.tsx`  
**Lines:** 9-40

```typescript
const photos = [
  {
    id: 1,
    url: 'YOUR_PHOTO_URL_HERE',
    caption: 'Your custom caption',
  },
  {
    id: 2,
    url: 'YOUR_PHOTO_URL_HERE',
    caption: 'Another sweet caption',
  },
  // Add as many as you want!
]
```

### Two Ways to Add Photos:

#### Option A: Online URLs
1. Upload photos to Imgur, Google Photos, or Cloudinary
2. Copy the direct image URL
3. Paste in the `url` field

#### Option B: Local Files
1. Create folder: `public/photos/`
2. Copy your photos there
3. Use: `url: '/photos/photo1.jpg'`

---

## 🎨 Colors & Styling

### 1. Background Gradient
**File:** `src/index.css`  
**Line:** 6

```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

**Romantic Color Suggestions:**
- Pink & Peach: `#ff9a9e 0%, #fad0c4 100%`
- Purple & Pink: `#a18cd1 0%, #fbc2eb 100%`
- Sunset: `#fa709a 0%, #fee140 100%`
- Ocean: `#667eea 0%, #764ba2 100%` (current)

---

### 2. Hero Title Color
**File:** `src/components/Hero.css`  
**Line:** 17

```css
background: linear-gradient(45deg, #fff, #ffb3d9, #fff);
```
👉 Change colors for different text effects

---

### 3. Heart Color
**File:** `src/App.css`  
**Line:** 21

```css
color: #ff6b9d;
```
👉 Change to match your theme

---

## ⚡ Animation Speed

### Slow Down/Speed Up Animations

**Hero Animation:**  
`src/components/Hero.tsx` - Line 16
```typescript
transition={{ duration: 1, delay: 0.3 }}
```

**Photo Gallery:**  
`src/components/PhotoGallery.tsx` - Line 60
```typescript
transition={{ duration: 0.5, delay: index * 0.1 }}
```

👉 Increase `duration` to slow down, decrease to speed up

---

## 📱 Page Title & Icon

### Browser Tab Title
**File:** `index.html`  
**Line:** 7

```html
<title>For My Love ❤️</title>
```
👉 Change to personalize the browser tab

---

## 🎯 Quick Checklist

Before deploying, make sure you've:

- [ ] Changed the hero title to something personal
- [ ] Written your own love message
- [ ] Replaced ALL 6 sample photos with real ones
- [ ] Added meaningful captions to each photo
- [ ] Updated the page title in index.html
- [ ] Tested on your phone (responsive design)
- [ ] Built the project (`npm run build`)
- [ ] Deployed to Netlify or Vercel

---

## 💡 Pro Tips

1. **Photo Quality:** Use at least 800x800px photos
2. **Captions:** Be specific - mention actual memories
3. **Colors:** Match her favorite colors if possible
4. **Testing:** Always preview before sharing
5. **Timing:** Share it at a meaningful moment

---

## 🚀 Ready to Deploy?

Once you've customized everything:

```bash
npm run build
```

Then upload the `dist` folder to:
- **Netlify Drop:** https://app.netlify.com/drop
- **Vercel:** Run `vercel` command

---

**Happy customizing! Make it uniquely yours! 💕**
