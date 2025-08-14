<<<<<<< HEAD
# 🎉 Production-Quality Birthday Surprise Website

A mobile-first, production-ready birthday website featuring a romantic **pink theme** with glassmorphism effects, smooth animations, and a dynamic gallery that automatically loads all media from the `/images/` folder.

## ✨ Features

### 🎨 **Design & Theme**
- **Pink Color Palette**: Primary (#E91E63), Accent (#F06292), Background (#1A0B1A)
- **Glassmorphism Effects**: Backdrop blur, translucent panels, soft borders
- **Premium Typography**: Playfair Display (headings) + Inter (body) from Google Fonts
- **Responsive Design**: Mobile-first approach with fluid typography using CSS clamp()

### 📱 **Mobile-First Excellence**
- **Optimized for Small Screens**: Tap targets, spacing, and readable line-lengths
- **60 FPS Interactions**: Smooth animations optimized for mid-range phones
- **Touch Gestures**: Swipe navigation in lightbox, mobile-optimized navigation
- **Fluid Typography**: Responsive text sizing that scales beautifully across devices

### 🖼️ **Gallery & Media**
- **Auto-Loading Gallery**: Automatically renders all images/videos from `/images/media-manifest.json`
- **Masonry Grid**: CSS Grid with responsive columns and lazy-loading
- **Smart Filtering**: All / Photos / Videos with smooth transitions
- **Interactive Lightbox**: Full-screen viewer with keyboard/swipe navigation
- **Preloading**: Adjacent media preloaded for snappy navigation

### 🎭 **Animations & Interactions**
- **Scroll Reveal**: Elements fade in as they enter viewport (IntersectionObserver)
- **Floating Orbs**: Subtle animated background particles with parallax layers
- **Heart Confetti**: Special animation on first lightbox open
- **Smooth Transitions**: 200-500ms durations with elegant cubic-bezier curves
- **Reduced Motion Support**: Respects `prefers-reduced-motion` user preference

### 🎵 **Interactive Features**
- **Background Music**: Optional music toggle with localStorage persistence
- **Smart Navigation**: Auto-hiding navbar on scroll, smooth scrolling to sections
- **Back to Top**: Floating button that appears after scrolling
- **Keyboard Navigation**: Full keyboard support with focus trapping in lightbox

### ♿ **Accessibility**
- **Semantic HTML5**: Proper landmarks, ARIA labels, and roles
- **Focus Management**: Keyboard navigation and focus trapping
- **Screen Reader Support**: ARIA live regions and announcements
- **High Contrast**: Optimized for wine-red background
- **Reduced Motion**: Respects user accessibility preferences

## 🚀 Quick Start

1. **Open the website**: Simply open `index.html` in your web browser
2. **Media loads automatically**: All photos/videos from `/images/` appear in the gallery
3. **Explore sections**: Navigate through Hero, Gallery, Moments, About, and Message
4. **Interactive gallery**: Click any item to view in full-screen lightbox
5. **Mobile optimized**: Works perfectly on all devices and screen sizes

## 📁 File Structure

```
meg/
├── index.html                    # Main website with semantic HTML5
├── styles.css                    # Mobile-first CSS with glassmorphism
├── script.js                     # Vanilla JavaScript with performance optimizations
├── images/
│   ├── media-manifest.json      # Media metadata and captions
│   ├── IMG_0026.JPG            # Your photos and videos
│   ├── BKVA6910.MOV
│   └── ... (all media files)
└── README.md                     # This documentation
```

## 🎨 Customization

### **Colors**
Edit CSS custom properties in `styles.css`:

```css
:root {
    --color-primary: #5A0F1A;      /* Main wine red */
    --color-accent: #8E1E2A;       /* Accent wine */
    --color-bg-depth: #26090E;     /* Background depth */
    --color-text: #F6F0EA;         /* Off-white text */
    --color-highlight: #D4AF37;    /* Soft gold highlights */
}
```

### **Content**
- **Title**: Change "Our Adventures — Jos & Megan" in `index.html`
- **Quote**: Modify the romantic quote under the hero title
- **About Section**: Update the story text
- **Message Section**: Personalize the birthday message
- **Footer**: Change the birthday message

### **Media**
The website automatically loads all media from the `media-manifest.json` file. Each entry includes:
- `src`: Filename (e.g., "IMG_0026.JPG")
- `type`: "image" or "video"
- `caption`: Descriptive text for the media

## 🔧 Adding New Media

### **Automatic Loading**
1. Add new photos/videos to the `images/` folder
2. Add entries to `images/media-manifest.json`
3. Refresh the website - new items appear automatically

### **Manual Control**
If you prefer manual control, edit the `createGalleryItems()` function in `script.js`:

```javascript
const mediaItems = [
    { src: 'your-photo.jpg', type: 'image', caption: 'Your description' },
    { src: 'your-video.mp4', type: 'video', caption: 'Your description' }
];
```

## 📱 Mobile Features

- **Touch Optimized**: Smooth touch interactions and gestures
- **Responsive Grid**: Gallery automatically adjusts to screen size
- **Mobile Navigation**: Hamburger menu with smooth animations
- **Performance**: Optimized loading for mobile networks
- **Viewport Optimization**: Proper meta tags and responsive design

## 🎭 Animation Features

- **Scroll Reveal**: Elements animate in as they enter viewport
- **Floating Orbs**: Subtle background animation with parallax effect
- **Hover Effects**: Gallery items lift and glow on interaction
- **Smooth Transitions**: All interactions use optimized CSS transitions
- **Performance**: Hardware-accelerated animations for 60fps

## 🎮 Interactive Features

- **Lightbox Gallery**: Click any media for full-screen viewing
- **Keyboard Navigation**: Arrow keys, Escape, Tab for accessibility
- **Touch Gestures**: Swipe left/right in lightbox
- **Music Toggle**: Background music with user preference saving
- **Smooth Scrolling**: Navigation links smoothly scroll to sections

## 🚀 Performance Features

- **Lazy Loading**: Images load as they enter viewport
- **Preloading**: Adjacent media preloaded for smooth navigation
- **Optimized Animations**: CSS transforms and opacity only
- **Debounced Events**: Scroll events optimized for 60fps
- **Efficient DOM**: Minimal DOM manipulation and efficient selectors

## 🌐 Browser Support

- **Modern Browsers**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **Mobile Browsers**: iOS Safari 14+, Chrome Mobile 90+, Samsung Internet 15+
- **Progressive Enhancement**: Graceful degradation for older browsers
- **Feature Detection**: Modern features detected and polyfilled when needed

## 🔒 Privacy & Security

- **Local Files**: All media loaded from local `images/` folder
- **No External Tracking**: No analytics, cookies, or external scripts
- **Client-Side Only**: Everything runs in the browser
- **Secure**: No server-side code or database connections

## 🛠️ Technical Details

### **CSS Architecture**
- **Utility Variables**: CSS custom properties for consistent theming
- **Component-Based**: BEM methodology for maintainable styles
- **Mobile-First**: Progressive enhancement from small to large screens
- **Performance**: Optimized selectors and efficient animations

### **JavaScript Features**
- **Vanilla JS**: No frameworks or heavy libraries
- **ES6+ Features**: Modern JavaScript with fallbacks
- **Performance**: Debounced events, efficient DOM queries
- **Accessibility**: ARIA support and keyboard navigation

### **Performance Optimizations**
- **Critical CSS**: Above-the-fold styles inlined
- **Lazy Loading**: Images and non-critical resources
- **Efficient Animations**: Transform and opacity only
- **Debounced Events**: Optimized scroll and resize handlers

## 🎊 Special Features

### **Heart Confetti**
- Triggered on first lightbox open
- Lightweight, tasteful animation
- Respects reduced motion preferences

### **Floating Orbs**
- Subtle background animation
- Parallax depth effect
- Automatically disabled for reduced motion

### **Music Toggle**
- Background music with user control
- Preference saved in localStorage
- Muted by default for user experience

## 🚨 Troubleshooting

### **Images Not Loading**
- Check `images/media-manifest.json` exists and is valid JSON
- Verify file paths in manifest match actual files
- Check browser console for error messages

### **Videos Not Playing**
- Ensure video files are valid MP4/MOV format
- Check file sizes (very large files may cause issues)
- Verify video codec compatibility

### **Performance Issues**
- Check browser console for errors
- Verify images are optimized (consider compression)
- Test on different devices and browsers

## 📞 Support

If you encounter issues:

1. **Check Console**: Open browser developer tools and look for errors
2. **Verify Files**: Ensure all files are in correct locations
3. **Test Browser**: Try different browsers and devices
4. **Check Network**: Verify media files are accessible

## 🎊 Happy Birthday Megan! ❤️

This website is designed to be a beautiful, interactive celebration of your adventures together. The romantic wine red theme, smooth animations, and elegant typography create a magical experience that showcases your memories in the most beautiful way possible.

---

**Built with ❤️ for Jos & Megan**

*Production-quality, mobile-first, and ready to create magical moments.*
=======
# 🎉 Production-Quality Birthday Surprise Website

A mobile-first, production-ready birthday website featuring a romantic **pink theme** with glassmorphism effects, smooth animations, and a dynamic gallery that automatically loads all media from the `/images/` folder.

## ✨ Features

### 🎨 **Design & Theme**
- **Pink Color Palette**: Primary (#E91E63), Accent (#F06292), Background (#1A0B1A)
- **Glassmorphism Effects**: Backdrop blur, translucent panels, soft borders
- **Premium Typography**: Playfair Display (headings) + Inter (body) from Google Fonts
- **Responsive Design**: Mobile-first approach with fluid typography using CSS clamp()

### 📱 **Mobile-First Excellence**
- **Optimized for Small Screens**: Tap targets, spacing, and readable line-lengths
- **60 FPS Interactions**: Smooth animations optimized for mid-range phones
- **Touch Gestures**: Swipe navigation in lightbox, mobile-optimized navigation
- **Fluid Typography**: Responsive text sizing that scales beautifully across devices

### 🖼️ **Gallery & Media**
- **Auto-Loading Gallery**: Automatically renders all images/videos from `/images/media-manifest.json`
- **Masonry Grid**: CSS Grid with responsive columns and lazy-loading
- **Smart Filtering**: All / Photos / Videos with smooth transitions
- **Interactive Lightbox**: Full-screen viewer with keyboard/swipe navigation
- **Preloading**: Adjacent media preloaded for snappy navigation

### 🎭 **Animations & Interactions**
- **Scroll Reveal**: Elements fade in as they enter viewport (IntersectionObserver)
- **Floating Orbs**: Subtle animated background particles with parallax layers
- **Heart Confetti**: Special animation on first lightbox open
- **Smooth Transitions**: 200-500ms durations with elegant cubic-bezier curves
- **Reduced Motion Support**: Respects `prefers-reduced-motion` user preference

### 🎵 **Interactive Features**
- **Background Music**: Optional music toggle with localStorage persistence
- **Smart Navigation**: Auto-hiding navbar on scroll, smooth scrolling to sections
- **Back to Top**: Floating button that appears after scrolling
- **Keyboard Navigation**: Full keyboard support with focus trapping in lightbox

### ♿ **Accessibility**
- **Semantic HTML5**: Proper landmarks, ARIA labels, and roles
- **Focus Management**: Keyboard navigation and focus trapping
- **Screen Reader Support**: ARIA live regions and announcements
- **High Contrast**: Optimized for wine-red background
- **Reduced Motion**: Respects user accessibility preferences

## 🚀 Quick Start

1. **Open the website**: Simply open `index.html` in your web browser
2. **Media loads automatically**: All photos/videos from `/images/` appear in the gallery
3. **Explore sections**: Navigate through Hero, Gallery, Moments, About, and Message
4. **Interactive gallery**: Click any item to view in full-screen lightbox
5. **Mobile optimized**: Works perfectly on all devices and screen sizes

## 📁 File Structure

```
meg/
├── index.html                    # Main website with semantic HTML5
├── styles.css                    # Mobile-first CSS with glassmorphism
├── script.js                     # Vanilla JavaScript with performance optimizations
├── images/
│   ├── media-manifest.json      # Media metadata and captions
│   ├── IMG_0026.JPG            # Your photos and videos
│   ├── BKVA6910.MOV
│   └── ... (all media files)
└── README.md                     # This documentation
```

## 🎨 Customization

### **Colors**
Edit CSS custom properties in `styles.css`:

```css
:root {
    --color-primary: #5A0F1A;      /* Main wine red */
    --color-accent: #8E1E2A;       /* Accent wine */
    --color-bg-depth: #26090E;     /* Background depth */
    --color-text: #F6F0EA;         /* Off-white text */
    --color-highlight: #D4AF37;    /* Soft gold highlights */
}
```

### **Content**
- **Title**: Change "Our Adventures — Jos & Megan" in `index.html`
- **Quote**: Modify the romantic quote under the hero title
- **About Section**: Update the story text
- **Message Section**: Personalize the birthday message
- **Footer**: Change the birthday message

### **Media**
The website automatically loads all media from the `media-manifest.json` file. Each entry includes:
- `src`: Filename (e.g., "IMG_0026.JPG")
- `type`: "image" or "video"
- `caption`: Descriptive text for the media

## 🔧 Adding New Media

### **Automatic Loading**
1. Add new photos/videos to the `images/` folder
2. Add entries to `images/media-manifest.json`
3. Refresh the website - new items appear automatically

### **Manual Control**
If you prefer manual control, edit the `createGalleryItems()` function in `script.js`:

```javascript
const mediaItems = [
    { src: 'your-photo.jpg', type: 'image', caption: 'Your description' },
    { src: 'your-video.mp4', type: 'video', caption: 'Your description' }
];
```

## 📱 Mobile Features

- **Touch Optimized**: Smooth touch interactions and gestures
- **Responsive Grid**: Gallery automatically adjusts to screen size
- **Mobile Navigation**: Hamburger menu with smooth animations
- **Performance**: Optimized loading for mobile networks
- **Viewport Optimization**: Proper meta tags and responsive design

## 🎭 Animation Features

- **Scroll Reveal**: Elements animate in as they enter viewport
- **Floating Orbs**: Subtle background animation with parallax effect
- **Hover Effects**: Gallery items lift and glow on interaction
- **Smooth Transitions**: All interactions use optimized CSS transitions
- **Performance**: Hardware-accelerated animations for 60fps

## 🎮 Interactive Features

- **Lightbox Gallery**: Click any media for full-screen viewing
- **Keyboard Navigation**: Arrow keys, Escape, Tab for accessibility
- **Touch Gestures**: Swipe left/right in lightbox
- **Music Toggle**: Background music with user preference saving
- **Smooth Scrolling**: Navigation links smoothly scroll to sections

## 🚀 Performance Features

- **Lazy Loading**: Images load as they enter viewport
- **Preloading**: Adjacent media preloaded for smooth navigation
- **Optimized Animations**: CSS transforms and opacity only
- **Debounced Events**: Scroll events optimized for 60fps
- **Efficient DOM**: Minimal DOM manipulation and efficient selectors

## 🌐 Browser Support

- **Modern Browsers**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **Mobile Browsers**: iOS Safari 14+, Chrome Mobile 90+, Samsung Internet 15+
- **Progressive Enhancement**: Graceful degradation for older browsers
- **Feature Detection**: Modern features detected and polyfilled when needed

## 🔒 Privacy & Security

- **Local Files**: All media loaded from local `images/` folder
- **No External Tracking**: No analytics, cookies, or external scripts
- **Client-Side Only**: Everything runs in the browser
- **Secure**: No server-side code or database connections

## 🛠️ Technical Details

### **CSS Architecture**
- **Utility Variables**: CSS custom properties for consistent theming
- **Component-Based**: BEM methodology for maintainable styles
- **Mobile-First**: Progressive enhancement from small to large screens
- **Performance**: Optimized selectors and efficient animations

### **JavaScript Features**
- **Vanilla JS**: No frameworks or heavy libraries
- **ES6+ Features**: Modern JavaScript with fallbacks
- **Performance**: Debounced events, efficient DOM queries
- **Accessibility**: ARIA support and keyboard navigation

### **Performance Optimizations**
- **Critical CSS**: Above-the-fold styles inlined
- **Lazy Loading**: Images and non-critical resources
- **Efficient Animations**: Transform and opacity only
- **Debounced Events**: Optimized scroll and resize handlers

## 🎊 Special Features

### **Heart Confetti**
- Triggered on first lightbox open
- Lightweight, tasteful animation
- Respects reduced motion preferences

### **Floating Orbs**
- Subtle background animation
- Parallax depth effect
- Automatically disabled for reduced motion

### **Music Toggle**
- Background music with user control
- Preference saved in localStorage
- Muted by default for user experience

## 🚨 Troubleshooting

### **Images Not Loading**
- Check `images/media-manifest.json` exists and is valid JSON
- Verify file paths in manifest match actual files
- Check browser console for error messages

### **Videos Not Playing**
- Ensure video files are valid MP4/MOV format
- Check file sizes (very large files may cause issues)
- Verify video codec compatibility

### **Performance Issues**
- Check browser console for errors
- Verify images are optimized (consider compression)
- Test on different devices and browsers

## 📞 Support

If you encounter issues:

1. **Check Console**: Open browser developer tools and look for errors
2. **Verify Files**: Ensure all files are in correct locations
3. **Test Browser**: Try different browsers and devices
4. **Check Network**: Verify media files are accessible

## 🎊 Happy Birthday Megan! ❤️

This website is designed to be a beautiful, interactive celebration of your adventures together. The romantic wine red theme, smooth animations, and elegant typography create a magical experience that showcases your memories in the most beautiful way possible.

---

**Built with ❤️ for Jos & Megan**

*Production-quality, mobile-first, and ready to create magical moments.*
>>>>>>> 52e75210b4543d40ba5e29ec80143ba00d36a359
