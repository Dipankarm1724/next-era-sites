# Next Era Sites - Setup Guide

## ✅ What's Already Done

Your complete website is built and running at **http://localhost:3000**

### 📁 Project Structure
```
NextEra/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Navigation with mobile menu
│   │   ├── Footer.jsx          # Footer with links & social
│   │   ├── FloatingCTA.jsx     # Floating "Get Quote" button
│   │   └── ScrollToTop.jsx     # Auto-scroll on route change
│   ├── pages/
│   │   ├── Home.jsx            # Landing page with hero & sections
│   │   ├── About.jsx           # Company info & team
│   │   ├── Services.jsx        # Service offerings
│   │   ├── Portfolio.jsx       # Project showcase
│   │   ├── Process.jsx         # Work process & timeline
│   │   ├── Pricing.jsx         # Pricing plans & FAQ
│   │   ├── Testimonials.jsx    # Client reviews
│   │   ├── Contact.jsx         # Contact form & info
│   │   └── Blog.jsx            # Blog articles
│   ├── App.jsx                 # Main app with routing
│   ├── main.jsx                # React entry point
│   └── index.css               # Global styles
├── public/
│   └── favicon.svg             # Site icon
├── package.json                # Dependencies
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # TailwindCSS config
└── README.md                   # Documentation
```

## 🎨 Customization Guide

### 1. Update Brand Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: '#1B2A49',    // Deep Blue
  accent: '#00FFFF',     // Electric Cyan
  secondary: '#0EA5E9',  // Sky Blue
}
```

### 2. Update Contact Information
Edit `src/components/Footer.jsx` and `src/pages/Contact.jsx`:
- Email: info@nexterasites.com
- Phone: +1 (555) 123-4567
- Address: 123 Web Street, Digital City, DC 12345

### 3. Replace Images
Current images use Unsplash placeholders. Replace with your own:
- Portfolio projects: `src/pages/Portfolio.jsx`
- Team photos: `src/pages/About.jsx`
- Blog thumbnails: `src/pages/Blog.jsx`

### 4. Update Content
Each page has editable content:
- **Home**: Hero text, stats, testimonials
- **About**: Mission, team bios, values
- **Services**: Service descriptions & features
- **Portfolio**: Project details & case studies
- **Pricing**: Plans, prices, features
- **Testimonials**: Client reviews
- **Blog**: Articles & categories

### 5. Connect Contact Form
The contact form in `src/pages/Contact.jsx` currently logs to console.

**Option A: Formspree (Easiest)**
```javascript
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

**Option B: EmailJS**
```bash
npm install @emailjs/browser
```

**Option C: Your Backend**
Update the `handleSubmit` function to POST to your API.

### 6. Add Google Maps
In `src/pages/Contact.jsx`, replace the map placeholder:
```html
<iframe
  src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE"
  width="100%"
  height="100%"
  style={{ border: 0 }}
  allowFullScreen
  loading="lazy"
/>
```

### 7. Add Analytics
In `index.html`, add before `</head>`:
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

## 🚀 Deployment

### Deploy to Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Drag & drop the 'dist' folder to Netlify
```

### Deploy to GitHub Pages
1. Update `vite.config.js`:
```javascript
export default defineConfig({
  base: '/your-repo-name/',
  // ...
})
```
2. Build and deploy:
```bash
npm run build
```

## 📱 Social Media Integration

### Update Social Links
Edit `src/components/Footer.jsx`:
```javascript
<a href="https://facebook.com/yourpage">
<a href="https://twitter.com/yourhandle">
<a href="https://linkedin.com/company/yourcompany">
<a href="https://instagram.com/yourhandle">
```

### Add WhatsApp
Already integrated in Contact page. Update number in:
```javascript
href="https://wa.me/15551234567"
```

## 🔧 Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Install new packages
npm install package-name
```

## 🎯 SEO Optimization

### Update Meta Tags
Edit `index.html`:
```html
<title>Your Company Name - Tagline</title>
<meta name="description" content="Your description">
<meta name="keywords" content="your, keywords">
```

### Add Per-Page Meta Tags
Install React Helmet:
```bash
npm install react-helmet-async
```

### Create Sitemap
After deployment, create `public/sitemap.xml`:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://yourdomain.com/</loc></url>
  <url><loc>https://yourdomain.com/about</loc></url>
  <!-- Add all pages -->
</urlset>
```

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill existing process
taskkill /F /IM node.exe

# Or change port in vite.config.js
server: { port: 3001 }
```

### Build Errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Images Not Loading
- Check image paths are correct
- Ensure images are in `public/` folder or imported in components
- Use absolute URLs for external images

## 📚 Resources

- [React Documentation](https://react.dev)
- [TailwindCSS Docs](https://tailwindcss.com/docs)
- [Framer Motion](https://www.framer.com/motion/)
- [Vite Guide](https://vitejs.dev/guide/)

## 🎉 You're All Set!

Your website is ready to customize and deploy. Start by updating the content in each page component, then deploy to your preferred hosting platform.

**Need help?** Check the README.md or component comments for more details.

---

Built with ❤️ using React, Vite, and TailwindCSS
