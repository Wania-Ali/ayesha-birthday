# 🎂 Happy Birthday Ayesha

A beautiful, interactive birthday website with 6 engaging screens. Built with HTML, CSS, and vanilla JavaScript.

## 🌟 Features

- **Password Protected** - Secure entry with password "2026"
- **Welcome Screen** - Animated greeting with floating particles
- **Countdown Timer** - Live countdown to September 1, 2026
- **Memory Gallery** - 8 customizable photo gallery items
- **Personal Message** - Heartfelt birthday wishes
- **Music & Celebration** - Audio player + confetti celebration
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Smooth Navigation** - Dot indicators + keyboard arrow support

## 📁 Project Structure

```
ayesha-birthday/
├── index.html          # Main HTML file
├── styles.css          # All styling
├── script.js           # Interactive functionality
├── images/             # Photo gallery folder
│   ├── gallery-1.jpg
│   ├── gallery-2.jpg
│   ├── gallery-3.jpg
│   ├── gallery-4.jpg
│   ├── gallery-5.jpg
│   ├── gallery-6.jpg
│   ├── gallery-7.jpg
│   └── gallery-8.jpg
├── music/              # Audio folder
│   └── birthday-song.mp3
└── README.md           # This file
```

## 🚀 Quick Start

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Wania-Ali/ayesha-birthday.git
   cd ayesha-birthday
   ```

2. **Add Your Photos:**
   - Create an `images/` folder
   - Add 8 photos named `gallery-1.jpg` through `gallery-8.jpg`
   - Recommended size: 300x300px or larger

3. **Add Your Music:**
   - Create a `music/` folder
   - Add your audio file as `birthday-song.mp3`

4. **Open in Browser:**
   - Double-click `index.html` or
   - Use a local server: `python -m http.server 8000`

## 🔐 Password

The password to unlock the gift is: **2026**

## 🎨 Customization

### Change Password
Edit `script.js`, look for:
```javascript
if (password === '2026') {  // Change '2026' to your password
```

### Change Birthday Date
Edit `index.html` and `script.js` to update the date from September 1, 2026.

### Customize Message
Edit the message in `index.html`, Screen 5 section.

### Customize Gallery Labels
Edit the gallery labels in `index.html`, Screen 4 section.

## 🌐 Deploy to GitHub Pages

1. Push to GitHub repository
2. Go to Settings → Pages
3. Select `main` branch as source
4. Your site will be live at: `https://username.github.io/ayesha-birthday/`

## 📱 Navigation

- **Dot Indicators** - Click to jump to any screen
- **Keyboard** - Use ← → arrow keys to navigate
- **Buttons** - Click navigation elements on each screen

## 🎯 Screen Guide

| Screen | Feature | Interaction |
|--------|---------|-------------|
| 1 | 🔐 Password | Enter code to unlock |
| 2 | 🎉 Welcome | View animated greeting |
| 3 | ⏳ Countdown | See live countdown timer |
| 4 | 🖼️ Gallery | Hover to see photo labels |
| 5 | 💌 Message | Read personalized wishes |
| 6 | 🎵 Music | Play audio + celebrate |

## 🛠️ Technologies Used

- **HTML5** - Structure
- **CSS3** - Modern styling with gradients & animations
- **JavaScript (ES6)** - Interactive functionality
- **Responsive Design** - Mobile-first approach

## 📝 Browser Support

- Chrome ✅
- Firefox ✅
- Safari ✅
- Edge ✅
- Mobile Browsers ✅

## ❤️ Special Features

- LocalStorage saves current screen
- Smooth animations & transitions
- Glassmorphism design elements
- Floating hearts & confetti effects
- Accessibility-friendly

## 🎁 Tips

- Add personal photos to the gallery
- Use a meaningful birthday song
- Customize the message with inside jokes
- Share the link with others to celebrate together!

## 📄 License

This project is open source and available for personal use.

---

**Made with ❤️ for Ayesha**