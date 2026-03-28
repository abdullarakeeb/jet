# 📸 Image Guide for APEX Aviation

## 🎵 Background Music - YouTube Integration

Your website now uses **YouTube video audio** as background music!

**Current Video:** [https://www.youtube.com/watch?v=nIO7nstL6ec](https://www.youtube.com/watch?v=nIO7nstL6ec)

### How to Change the Music:
1. Open `script.js`
2. Find line with `videoId: 'nIO7nstL6ec'`
3. Replace with your YouTube video ID (the part after `watch?v=`)
4. Update the `playlist` parameter with the same ID for looping

Example:
```javascript
videoId: 'YOUR_VIDEO_ID_HERE',
playerVars: {
    // ... other settings
    'playlist': 'YOUR_VIDEO_ID_HERE'
}
```

---

## 🖼️ Images Currently Used

All images are sourced from **Unsplash** (free, high-quality stock photos). Here's what's being used:

### 1. **About Section Visual Card**
- **Current:** Private jet interior
- **URL:** `https://images.unsplash.com/photo-1540962351504-03099e0a754b`
- **Location in code:** Line ~196 in `index.html`

### 2. **Fleet Aircraft Images**

**Gulfstream G700:**
- **Current:** Business jet exterior
- **URL:** `https://images.unsplash.com/photo-1583792388583-c5e0e6a7e026`
- **Location:** Line ~237 in `index.html`

**Bombardier Global 7500:**
- **Current:** Private jet in flight
- **URL:** `https://images.unsplash.com/photo-1436491865332-7a61a109cc05`
- **Location:** Line ~283 in `index.html`

**Dassault Falcon 8X:**
- **Current:** Luxury aircraft
- **URL:** `https://images.unsplash.com/photo-1474302770737-173ee21bab63`
- **Location:** Line ~329 in `index.html`

### 3. **Destination Images**

**Dubai:**
- **URL:** `https://images.unsplash.com/photo-1512453979798-5ea266f8880c`
- **Shows:** Burj Khalifa skyline

**Monaco:**
- **URL:** `https://images.unsplash.com/photo-1516483638261-f4dbaf036963`
- **Shows:** Monaco harbor

**Maldives:**
- **URL:** `https://images.unsplash.com/photo-1514282401047-d79a71a590e8`
- **Shows:** Tropical resort

**St. Moritz:**
- **URL:** `https://images.unsplash.com/photo-1551524164-687a55dd1126`
- **Shows:** Swiss Alps

**Tokyo:**
- **URL:** `https://images.unsplash.com/photo-1540959733332-eab4deabeeaf`
- **Shows:** Tokyo cityscape

**Aspen:**
- **URL:** `https://images.unsplash.com/photo-1605540436563-5bca919ae766`
- **Shows:** Mountain resort

---

## 🔄 How to Replace Images

### Option 1: Use Your Own Images (Recommended for Production)

1. **Create an images folder:**
   ```
   Jet/
   ├── images/
   │   ├── about-luxury-jet.jpg
   │   ├── fleet-gulfstream.jpg
   │   ├── fleet-bombardier.jpg
   │   ├── fleet-dassault.jpg
   │   ├── dest-dubai.jpg
   │   ├── dest-monaco.jpg
   │   └── etc...
   ├── index.html
   ├── script.js
   └── styles.css
   ```

2. **Update image URLs in index.html:**
   Replace the Unsplash URLs with local paths:
   ```html
   <!-- Before -->
   style="background-image: url('https://images.unsplash.com/photo-...');"
   
   <!-- After -->
   style="background-image: url('images/about-luxury-jet.jpg');"
   ```

### Option 2: Use Different Unsplash Images

1. Visit [Unsplash.com](https://unsplash.com)
2. Search for images (e.g., "private jet", "luxury aircraft")
3. Copy the image URL
4. Paste into the `background-image: url('...')` sections in `index.html`

**Pro tip:** Add `?w=1200&q=80` to Unsplash URLs for optimized loading:
```html
url('https://images.unsplash.com/photo-YOUR-ID?w=1200&q=80')
```

### Option 3: Use Other Stock Photo Sites

- **Pexels:** https://www.pexels.com
- **Pixabay:** https://pixabay.com
- **Freepik:** https://www.freepik.com

---

## 📐 Recommended Image Dimensions

For best results, use these sizes:

| Section | Recommended Size | Aspect Ratio |
|---------|-----------------|--------------|
| About Visual Card | 800 x 1000px | 4:5 |
| Fleet Images | 1200 x 900px | 4:3 |
| Destination Cards | 800 x 800px | 1:1 |

---

## 🎨 Image Optimization Tips

1. **Compress images** before uploading (use TinyPNG.com or similar)
2. **Use WebP format** for better performance (modern browsers support it)
3. **Lazy loading** is already implemented in the JavaScript
4. Keep file sizes under 500KB for fast loading

---

## 🚀 Quick Find & Replace

To quickly change all images, search for these patterns in `index.html`:

```html
background-image: url('https://images.unsplash.com/
```

Then replace with your image paths.

---

## 💡 Advanced: Using `<img>` Tags Instead

If you prefer using `<img>` tags instead of background images:

**Before (CSS background):**
```html
<div class="dest-image" style="background-image: url('image.jpg');"></div>
```

**After (img tag):**
```html
<div class="dest-image">
    <img src="image.jpg" alt="Dubai Skyline">
</div>
```

Then update CSS in `styles.css`:
```css
.dest-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}
```

---

## 📝 Notes

- All current images are **free to use** from Unsplash
- No attribution required (but appreciated)
- Images load with fade-in animations (check `script.js`)
- Parallax effects are applied to some images

---

## 🆘 Troubleshooting

**Images not loading?**
- Check file paths are correct
- Ensure images folder is in the same directory as index.html
- Check image file extensions (.jpg, .png, .webp)
- Open browser console (F12) to see any errors

**Images loading slowly?**
- Compress images to smaller file sizes
- Use WebP format
- Consider using a CDN for hosting

---

**Need help?** Check the main README.md for more information!


