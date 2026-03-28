# 🚀 APEX AVIATION - Quick Setup Guide

## Instant Launch (30 seconds)

1. **Open the website**
   ```
   Double-click index.html
   ```
   That's it! The website runs entirely in your browser.

2. **Navigate**
   - Click the music icon on the right to toggle ambient sound
   - Scroll down to explore all sections
   - Try clicking buttons and hovering over elements
   - Submit the contact form to see animations

## 🎵 Adding Background Music (Optional)

### Option 1: Use Your Own Audio File

1. Get an MP3 file (instrumental, ambient, or luxury lounge music recommended)
2. Place it in the same folder as `index.html`
3. Name it `background-music.mp3` OR:
4. Edit `script.js` (line ~243):
   ```javascript
   // Find this line:
   audioElement = new Audio();
   
   // Replace with:
   audioElement.src = 'background-music.mp3';
   ```

### Option 2: Use a URL

Use a hosted audio file:
```javascript
audioElement.src = 'https://your-domain.com/music.mp3';
```

### 🎶 Recommended Music Style
- Ambient electronic
- Luxury lounge
- Smooth jazz
- Corporate/inspirational
- Keep it subtle (30-40% volume)

### Free Music Resources
- **YouTube Audio Library** - Free, no attribution
- **Pixabay Music** - Free music downloads
- **Free Music Archive** - Creative commons music
- **Incompetech** - Royalty-free music

## 🎨 Quick Customization

### Change Company Name

**index.html** - Replace "APEX" and "AVIATION":
```html
<span class="logo-text">YOUR NAME</span>
<span class="logo-subtitle">YOUR TAGLINE</span>
```

### Change Colors

**styles.css** (lines 18-27):
```css
:root {
    --gold: #D4AF37;        /* Your primary color */
    --navy: #0A1128;        /* Your background color */
    /* Change these to match your brand */
}
```

### Popular Color Schemes

**Elegant Purple & Gold**
```css
--gold: #D4AF37;
--navy: #1a0033;
```

**Modern Blue & Silver**
```css
--gold: #C0C0C0;
--navy: #001F3F;
```

**Luxury Black & Gold**
```css
--gold: #FFD700;
--navy: #000000;
```

### Add Real Images

Replace placeholder backgrounds with your images:

**CSS** - Add to `styles.css`:
```css
.jet-1::before {
    background-image: url('images/jet1.jpg');
    background-size: cover;
}

.dest-dubai {
    background-image: url('images/dubai.jpg');
    background-size: cover;
}
```

## 📧 Connect Contact Form

### Option 1: Formspree (Easiest)

1. Sign up at [formspree.io](https://formspree.io)
2. Get your form endpoint
3. Edit `script.js` contact form section:
```javascript
// Replace the setTimeout simulation with:
fetch('https://formspree.io/f/YOUR_FORM_ID', {
    method: 'POST',
    body: JSON.stringify(formData),
    headers: {
        'Content-Type': 'application/json'
    }
}).then(response => {
    if (response.ok) {
        submitBtn.innerHTML = '<span>MESSAGE SENT ✓</span>';
        showNotification('Thank you! We will contact you shortly.');
    }
});
```

### Option 2: EmailJS

1. Sign up at [emailjs.com](https://www.emailjs.com)
2. Add their script to `index.html`
3. Update form submission in `script.js`

### Option 3: Your Backend

Send form data to your API endpoint:
```javascript
fetch('https://your-api.com/contact', {
    method: 'POST',
    body: JSON.stringify(formData),
    headers: {
        'Content-Type': 'application/json'
    }
})
```

## 🌐 Deploy to Web (Free Options)

### Netlify (Recommended)

1. Go to [netlify.com](https://netlify.com)
2. Drag and drop your folder
3. Done! Get a free URL like `apex-aviation.netlify.app`

### GitHub Pages

1. Create a GitHub account
2. Create a new repository
3. Upload your files
4. Enable GitHub Pages in settings
5. Your site: `username.github.io/repo-name`

### Vercel

1. Go to [vercel.com](https://vercel.com)
2. Import your project
3. Deploy with one click

## 📱 Test on Mobile

### Using Phone on Same Network

1. Find your computer's IP address
   - Windows: `ipconfig` in CMD
   - Mac/Linux: `ifconfig` in Terminal

2. Start a local server:
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Python 2
   python -m SimpleHTTPServer 8000
   
   # Node.js (with npx)
   npx http-server
   ```

3. Open on phone: `http://YOUR-IP:8000`

## 🐛 Troubleshooting

### Animations Not Working?
- ✅ Check if JavaScript is enabled
- ✅ Open browser console (F12) for errors
- ✅ Make sure GSAP CDN link is loading

### Music Not Playing?
- ✅ Check if audio file path is correct
- ✅ Some browsers require user interaction before playing audio
- ✅ Check browser console for errors

### Page Looks Broken?
- ✅ Make sure all 3 files are in the same folder
- ✅ Clear browser cache (Ctrl+Shift+R)
- ✅ Try a different browser

### Fonts Not Loading?
- ✅ Check internet connection (fonts load from Google)
- ✅ Firewall might be blocking Google Fonts
- ✅ Download fonts locally if needed

## 🎯 Performance Tips

### For Best Performance

1. **Optimize Images**
   - Use WebP format when possible
   - Compress images (TinyPNG, Squoosh)
   - Max width: 2000px for full-screen images

2. **Reduce Particle Count** (for slower devices)
   - Edit `script.js` line ~127:
   ```javascript
   const particleCount = 50; // Reduce from 100
   ```

3. **Disable Heavy Animations** (optional)
   - Comment out particle system
   - Reduce GSAP animation durations

## 🔒 GDPR / Privacy

If you're in EU or serving EU customers:

1. Add cookie consent banner
2. Add privacy policy page
3. Update contact form with consent checkbox
4. Include data processing information

## 📊 Add Analytics

### Google Analytics

Add before `</head>` in `index.html`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## 🎨 Advanced Customization

### Add More Aircraft

Copy a `.fleet-item` in `index.html` and update details.

### Add More Destinations

Copy a `.dest-card` and update city/country.

### Change Animation Speed

Edit `script.js` GSAP durations:
```javascript
duration: 1,  // Change this number (seconds)
```

## 📞 Support Resources

- **GSAP Docs**: https://greensock.com/docs/
- **CSS Grid Guide**: https://css-tricks.com/snippets/css/complete-guide-grid/
- **MDN Web Docs**: https://developer.mozilla.org/

## 🎉 You're Ready!

Your luxury aviation website is now ready to impress visitors!

### Next Steps:
1. ✅ Add your real content and images
2. ✅ Connect contact form to email
3. ✅ Add background music
4. ✅ Deploy to web hosting
5. ✅ Share with the world!

---

**Need help?** Check the README.md for detailed documentation.

**Enjoy your epic website!** ✈️✨


