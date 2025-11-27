📸 HOW TO ADD YOUR GIRLFRIEND'S PHOTOS
==========================================

STEP 1: Copy Your Photos Here
------------------------------
Place your girlfriend's photos in this folder (public/images/)

STEP 2: Name Your Photos
-------------------------
Rename your photos to match these names:
  • photo1.jpg
  • photo2.jpg
  • photo3.jpg
  • photo4.jpg
  • photo5.jpg
  • photo6.jpg

You can use .jpg, .jpeg, or .png format.

STEP 3: Add More Photos (Optional)
-----------------------------------
Want more than 6 photos? 
1. Add more photos here (photo7.jpg, photo8.jpg, etc.)
2. Edit src/components/PhotoGallery.tsx
3. Add more items to the photos array:

{
  id: 7,
  url: '/images/photo7.jpg',
  caption: 'Your custom caption here',
},

TIPS:
-----
✓ Use high-quality photos (at least 800px wide)
✓ Compress large files at tinypng.com if needed
✓ Supported formats: .jpg, .jpeg, .png, .webp
✓ Keep file sizes under 2MB each for fast loading

EXAMPLE FILE STRUCTURE:
-----------------------
public/
  images/
    photo1.jpg  ← Your first photo
    photo2.jpg  ← Your second photo
    photo3.jpg  ← Your third photo
    photo4.jpg
    photo5.jpg
    photo6.jpg
    README.txt  ← This file

After adding photos, run: npm run dev
Then open: http://localhost:5173

Your photos will appear in the gallery! 💕
