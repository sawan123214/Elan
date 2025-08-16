# Élan Sneakers - Classic Collection

A modern, elegant e-commerce website for premium sneakers with a classic design aesthetic.

## 🎨 Features

- **Classic Design**: Elegant typography with Playfair Display and Source Sans Pro fonts
- **Responsive Layout**: Works perfectly on desktop, tablet, and mobile
- **User Authentication**: Login/Register system with session management
- **Product Showcase**: Featured collections, women's section, and new arrivals
- **Newsletter Subscription**: Email signup for updates
- **Shopping Cart**: Add to cart functionality (frontend ready)

## 🚀 Live Demo

[Your deployed URL will go here]

## 🛠️ Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Custom properties, Flexbox, Grid, Animations
- **JavaScript**: ES6+, Local Storage, DOM manipulation
- **Boxicons**: Icon library
- **Google Fonts**: Playfair Display & Source Sans Pro

## 📁 Project Structure

```
élan-sneakers/
├── index.html          # Main homepage
├── login.html          # Authentication page
├── style.css           # Main stylesheet
├── script.js           # Main JavaScript
├── server.js           # Backend server (if using)
├── routes/             # API routes
├── package.json        # Dependencies
└── README.md          # This file
```

## 🚀 Quick Deploy

### Option 1: Netlify (Recommended)
1. Go to [netlify.com](https://netlify.com)
2. Sign up with GitHub
3. Click "New site from Git"
4. Select your repository
5. Deploy!

### Option 2: GitHub Pages
1. Push code to GitHub
2. Go to Settings → Pages
3. Select "Deploy from a branch"
4. Choose "main" branch
5. Your site will be live at: `https://username.github.io/repo-name`

### Option 3: Vercel
1. Go to [vercel.com](https://vercel.com)
2. Import your GitHub repository
3. Deploy automatically

## 🎯 Getting Started

### Prerequisites
- Modern web browser
- Text editor (VS Code recommended)
- Git (for version control)

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/elan-sneakers.git
   cd elan-sneakers
   ```

2. Open `index.html` in your browser or use a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   ```

3. Visit `http://localhost:8000` in your browser

## 🎨 Customization

### Colors
Edit CSS custom properties in `style.css`:
```css
:root {
  --primary-color: #2c3e50;
  --secondary-color: #8b4513;
  --accent-color: #d4af37;
  /* ... more colors */
}
```

### Fonts
Change fonts in `style.css`:
```css
--heading-font: 'Your Heading Font', serif;
--body-font: 'Your Body Font', sans-serif;
```

### Content
- Update product images in HTML
- Modify text content in `index.html` and `login.html`
- Add new sections as needed

## 🔧 Backend Integration

If you want to add a backend:
1. Install dependencies: `npm install`
2. Start server: `npm start`
3. API will be available at `http://localhost:3000`

## 📱 Responsive Design

The website is fully responsive with breakpoints:
- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: < 768px

## 🌟 Features in Detail

### Authentication System
- Login/Register forms
- Session management with localStorage
- User status display in navigation
- Logout functionality

### Product Display
- Featured products with hover effects
- Collection showcases
- Women's section
- New arrivals grid

### User Experience
- Smooth animations and transitions
- Loading states
- Error handling
- Success messages

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Design inspiration from classic fashion brands
- Icons from [Boxicons](https://boxicons.com/)
- Fonts from [Google Fonts](https://fonts.google.com/)

## 📞 Support

For support or questions:
- Create an issue on GitHub
- Email: [your-email@example.com]

---

**Élan Sneakers** - Where classic meets contemporary elegance.
