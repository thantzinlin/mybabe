# 🎨 Background Image Customization Guide

## Hero Section Background

Your hero section now has a beautiful background image with stunning effects!

### 📸 Current Setup

**File:** `src/components/Hero.tsx`
**Background Image:** `/images/photo-5.jpg`

### 🎨 Visual Effects Applied

1. **Cover Effect** - Image fills the entire screen
2. **Center Position** - Image is centered perfectly
3. **Fixed Parallax** - Background stays fixed while scrolling (creates depth)
4. **Gradient Overlay** - Beautiful purple/pink gradient over the image
5. **Subtle Blur** - Dreamy blur effect for romantic feel
6. **Enhanced Text Shadows** - Text is crisp and readable

### 🔧 Change the Background Image

**Option 1: Use a Different Photo**

Edit `src/components/Hero.tsx` line 5:
```typescript
const backgroundImage = '/images/photo-1.jpg'  // Change to any photo
```

**Option 2: Use Multiple Photos**

You can even randomize or change based on conditions:
```typescript
const photos = ['/images/photo-1.jpg', '/images/photo-2.jpg', '/images/photo-3.jpg']
const backgroundImage = photos[Math.floor(Math.random() * photos.length)]
```

### 🎨 Adjust Overlay Darkness

**Make overlay lighter or darker:**

Edit `src/components/Hero.css` lines 20-25:

```css
/* Current: 70% opacity overlay */
background: linear-gradient(
  135deg, 
  rgba(102, 126, 234, 0.7) 0%,    /* Change 0.7 to adjust */
  rgba(118, 75, 162, 0.7) 50%,    /* Change 0.7 to adjust */
  rgba(240, 147, 251, 0.6) 100%   /* Change 0.6 to adjust */
);
```

**Opacity Guide:**
- `0.3` - Very light (shows more of photo)
- `0.5` - Medium (balanced)
- `0.7` - Current (good readability)
- `0.9` - Very dark (maximum readability)

### 🌈 Change Overlay Colors

**Current colors:**
- Purple: `rgba(102, 126, 234, 0.7)`
- Dark Purple: `rgba(118, 75, 162, 0.7)`
- Pink: `rgba(240, 147, 251, 0.6)`

**Try these romantic color combinations:**

**Soft Pink:**
```css
background: linear-gradient(
  135deg, 
  rgba(255, 154, 158, 0.7) 0%, 
  rgba(250, 208, 196, 0.7) 100%
);
```

**Sunset Orange:**
```css
background: linear-gradient(
  135deg, 
  rgba(250, 112, 154, 0.7) 0%, 
  rgba(254, 225, 64, 0.6) 100%
);
```

**Ocean Blue:**
```css
background: linear-gradient(
  135deg, 
  rgba(67, 198, 172, 0.7) 0%, 
  rgba(25, 22, 84, 0.7) 100%
);
```

**Rose Gold:**
```css
background: linear-gradient(
  135deg, 
  rgba(236, 119, 171, 0.7) 0%, 
  rgba(250, 174, 50, 0.6) 100%
);
```

### 💫 Adjust Blur Effect

**Edit `src/components/Hero.css` line 37:**

```css
backdrop-filter: blur(2px);  /* Current: subtle blur */
```

**Blur options:**
- `blur(0px)` - No blur (sharp image)
- `blur(2px)` - Subtle blur (current)
- `blur(5px)` - Medium blur (dreamy)
- `blur(10px)` - Heavy blur (very soft)

### 🎯 Remove Parallax Effect

If you don't want the fixed scrolling effect:

**Edit `src/components/Hero.tsx` line 14:**

```typescript
// Remove this line:
backgroundAttachment: 'fixed'

// Or change to:
backgroundAttachment: 'scroll'
```

### 📐 Background Position Options

**Edit `src/components/Hero.tsx` line 13:**

```typescript
backgroundPosition: 'center'  // Current

// Try these:
backgroundPosition: 'top'      // Focus on top of image
backgroundPosition: 'bottom'   // Focus on bottom
backgroundPosition: 'left'     // Focus on left side
backgroundPosition: 'right'    // Focus on right side
backgroundPosition: '50% 30%'  // Custom position
```

### 🎨 Complete Custom Example

```typescript
// Hero.tsx
const backgroundImage = '/images/photo-1.jpg'

return (
  <section 
    className="hero"
    style={{ 
      backgroundImage: `url(${backgroundImage})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center top',  // Focus on top
      backgroundAttachment: 'scroll'     // Normal scroll
    }}
  >
```

```css
/* Hero.css - Lighter overlay */
.hero::before {
  background: linear-gradient(
    135deg, 
    rgba(255, 154, 158, 0.5) 0%,   /* Lighter pink */
    rgba(250, 208, 196, 0.5) 100%
  );
}

/* No blur */
.hero::after {
  backdrop-filter: blur(0px);
}
```

### 💡 Pro Tips

1. **Choose the right photo:**
   - Use a photo with good contrast
   - Avoid busy backgrounds
   - Portrait or landscape both work

2. **Test readability:**
   - Make sure text is easy to read
   - Adjust overlay opacity if needed
   - Check on mobile devices

3. **Match your theme:**
   - Use overlay colors that complement the photo
   - Keep it romantic and soft
   - Don't overdo the effects

4. **Performance:**
   - Compress images (use tinypng.com)
   - Keep file size under 500KB
   - Use .jpg for photos

### 🔄 Quick Presets

**Preset 1: Soft & Dreamy**
```css
/* Light overlay, medium blur */
.hero::before {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.3) 0%, rgba(240, 147, 251, 0.4) 100%);
}
.hero::after {
  backdrop-filter: blur(5px);
}
```

**Preset 2: Bold & Vibrant**
```css
/* Dark overlay, no blur */
.hero::before {
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.8) 0%, rgba(118, 75, 162, 0.8) 100%);
}
.hero::after {
  backdrop-filter: blur(0px);
}
```

**Preset 3: Romantic Pink**
```css
/* Pink overlay, light blur */
.hero::before {
  background: linear-gradient(135deg, rgba(255, 154, 158, 0.6) 0%, rgba(250, 208, 196, 0.5) 100%);
}
.hero::after {
  backdrop-filter: blur(3px);
}
```

---

**Experiment and find what looks best with your photo! 💕**
