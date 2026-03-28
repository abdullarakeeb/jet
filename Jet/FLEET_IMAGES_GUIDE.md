# 🛩️ Fleet Images Guide - Adding Specific Aircraft Model Images

## Current Aircraft Models

Your fleet section features three luxury aircraft:
1. **Gulfstream G700**
2. **Bombardier Global 7500**
3. **Dassault Falcon 8X**

## 📸 How to Add Specific Aircraft Model Images

### Option 1: Use Unsplash (Current Method)

The current images use Unsplash. To find specific aircraft model images:

1. **Visit Unsplash.com**
2. **Search for:**
   - "Gulfstream G700"
   - "Bombardier Global 7500"
   - "Dassault Falcon 8X"
3. **Copy the image URL** from Unsplash
4. **Replace in index.html** (see locations below)

### Option 2: Use Your Own Images (Recommended)

1. **Find or take photos** of the specific aircraft models
2. **Save images** to the `images/` folder:
   ```
   images/
   ├── gulfstream-g700.jpg
   ├── bombardier-global-7500.jpg
   └── dassault-falcon-8x.jpg
   ```
3. **Update index.html** with local paths:
   ```html
   background-image: url('images/gulfstream-g700.jpg');
   ```

### Option 3: Use Stock Photo Sites

**Free Options:**
- **Pexels.com** - Search for aircraft models
- **Pixabay.com** - Free aircraft photos
- **Wikimedia Commons** - Aircraft photos

**Paid Options:**
- **Getty Images** - Professional aircraft photography
- **Shutterstock** - High-quality aircraft images

---

## 📍 Image Locations in Code

### Gulfstream G700
**File:** `index.html`  
**Line:** ~220  
**Current:** Generic business jet image  
**Replace with:** Gulfstream G700 specific image

### Bombardier Global 7500
**File:** `index.html`  
**Line:** ~263  
**Current:** Generic business jet image  
**Replace with:** Bombardier Global 7500 specific image

### Dassault Falcon 8X
**File:** `index.html`  
**Line:** ~305  
**Current:** Generic business jet image  
**Replace with:** Dassault Falcon 8X specific image

---

## 🔧 How to Replace Images

### Step 1: Find Your Image
Get the URL or file path of your aircraft image.

### Step 2: Open index.html
Find the fleet section (around line 217-343).

### Step 3: Replace Image URL

**For Gulfstream G700:**
```html
<!-- Find this line (~220) -->
<div class="image-placeholder jet-1" style="background-image: url('YOUR_IMAGE_URL_HERE'); background-size: cover; background-position: center;"></div>

<!-- Replace YOUR_IMAGE_URL_HERE with your image URL or path -->
```

**For Bombardier Global 7500:**
```html
<!-- Find this line (~263) -->
<div class="image-placeholder jet-2" style="background-image: url('YOUR_IMAGE_URL_HERE'); background-size: cover; background-position: center;"></div>
```

**For Dassault Falcon 8X:**
```html
<!-- Find this line (~305) -->
<div class="image-placeholder jet-3" style="background-image: url('YOUR_IMAGE_URL_HERE'); background-size: cover; background-position: center;"></div>
```

---

## 📐 Recommended Image Specifications

| Property | Value |
|----------|-------|
| **Width** | 1200px minimum |
| **Height** | 900px minimum |
| **Aspect Ratio** | 4:3 or 16:9 |
| **Format** | JPG or WebP |
| **File Size** | Under 500KB (optimized) |
| **Orientation** | Landscape (horizontal) |

---

## 🎨 Image Tips

### Best Image Types:
- ✅ **Aircraft in flight** (dramatic)
- ✅ **Aircraft on tarmac** (professional)
- ✅ **Close-up of aircraft** (detailed)
- ✅ **Aircraft interior** (luxury feel)

### What to Avoid:
- ❌ Low resolution images
- ❌ Blurry or dark images
- ❌ Images with watermarks
- ❌ Portrait orientation (vertical)

---

## 🔍 Where to Find Aircraft Images

### 1. **Aircraft Manufacturer Websites**
- **Gulfstream.com** - Official G700 photos
- **Bombardier.com** - Global 7500 gallery
- **Dassault.com** - Falcon 8X images

### 2. **Aviation Photography Sites**
- **JetPhotos.net** - Aircraft photos database
- **Airliners.net** - Professional aircraft photography
- **PlaneSpotters.net** - Aircraft spotting photos

### 3. **Stock Photo Sites**
- **Unsplash.com** - Free high-quality photos
- **Pexels.com** - Free stock photos
- **Pixabay.com** - Free images

### 4. **Aviation Magazines**
- **Aviation Week** - Professional aircraft images
- **Business Jet Traveler** - Luxury jet photos

---

## 💡 Quick Replace Example

### Using Local Images:

1. **Download images** and save to `images/` folder:
   ```
   images/gulfstream-g700.jpg
   images/bombardier-global-7500.jpg
   images/dassault-falcon-8x.jpg
   ```

2. **Update HTML:**
   ```html
   <!-- Gulfstream G700 -->
   background-image: url('images/gulfstream-g700.jpg');
   
   <!-- Bombardier Global 7500 -->
   background-image: url('images/bombardier-global-7500.jpg');
   
   <!-- Dassault Falcon 8X -->
   background-image: url('images/dassault-falcon-8x.jpg');
   ```

### Using Unsplash URLs:

1. **Search Unsplash** for each aircraft model
2. **Copy image URL** from Unsplash
3. **Add parameters** for optimization:
   ```
   https://images.unsplash.com/photo-XXXXX?w=1200&q=80&auto=format&fit=crop
   ```

---

## ✅ Testing Your Images

After replacing images:

1. **Open index.html** in browser
2. **Navigate to Fleet section**
3. **Check each aircraft image:**
   - ✅ Image loads correctly
   - ✅ Image is clear and high-quality
   - ✅ Image matches the aircraft model
   - ✅ Image displays properly on mobile

---

## 🎯 Current Image Status

| Aircraft | Status | Action Needed |
|----------|--------|---------------|
| Gulfstream G700 | Generic image | Replace with G700 specific |
| Bombardier Global 7500 | Generic image | Replace with Global 7500 specific |
| Dassault Falcon 8X | Generic image | Replace with Falcon 8X specific |

---

## 📝 Notes

- **Copyright:** Ensure you have rights to use the images
- **Optimization:** Compress images before adding (use TinyPNG.com)
- **Consistency:** Use similar style/angle for all three images
- **Quality:** Use high-resolution images for best results

---

**Need help?** The images are currently using generic business jet photos. Replace them with specific aircraft model images using the instructions above!


