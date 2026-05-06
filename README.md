# Weekly Journey - React Blog

A React-based blog documenting a 16-week journey of growth and learning, converted from the original HTML/CSS/JavaScript version.

## Features

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Interactive Blog Cards**: Click any week to view detailed content
- **Modal System**: Full blog post content with image galleries
- **Lightbox Gallery**: Click images in modals for full-screen viewing
- **Smooth Navigation**: Animated scrolling between sections
- **Mobile Menu**: Hamburger menu for mobile devices
- **Modern UI**: Beautiful gradients, animations, and hover effects

## Project Structure

```
weekly-journey-react/
├── public/
│   ├── index.html
│   └── images/
│       ├── bg.jpg
│       ├── hero1.jpg
│       ├── WEEK 1.jpg
│       ├── W2.jpg
│       ├── W3.jpg
│       └── ... (all week images)
├── src/
│   ├── components/
│   │   ├── Navigation.js
│   │   ├── Hero.js
│   │   ├── BlogSection.js
│   │   ├── Modal.js
│   │   ├── AboutSection.js
│   │   └── Footer.js
│   ├── App.js
│   ├── index.js
│   ├── styles.css
│   └── blogData.js
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
   ```bash
   cd "c:\Users\Kristelle Anne\Desktop\Weekly blog"
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open your browser and navigate to `http://localhost:3000`

### Building for Production

To create an optimized production build:

```bash
npm run build
```

The build files will be created in a `build` folder.

## Components Overview

### App.js
Main application component that manages state and coordinates all other components.

### Navigation.js
Responsive navigation bar with mobile hamburger menu and smooth scroll functionality.

### Hero.js
Landing section with hero image, title, and call-to-action button.

### BlogSection.js
Grid of blog cards for each week, with intersection observer animations.

### Modal.js
Modal system for displaying full blog post content with image galleries and lightbox functionality.

### AboutSection.js
About section describing the journey and purpose of the blog.

### Footer.js
Footer with navigation links and social media icons.

## Key Features Implemented

### React Hooks
- `useState` for managing modal state, mobile menu, and lightbox
- `useEffect` for keyboard navigation and scroll animations
- `useRef` for DOM element references

### Image Handling
- All images copied to `public/images/` folder
- Fallback gradients for missing images
- Error handling for broken image links

### Animations
- Intersection Observer for scroll-triggered animations
- CSS transitions for hover effects
- Modal and lightbox animations

### Responsive Design
- Mobile-first approach with media queries
- Flexible grid layouts
- Touch-friendly navigation

## Original vs React

The React version maintains all the functionality and styling of the original HTML version while adding:

- Component-based architecture
- State management with React hooks
- Better code organization and reusability
- Improved performance with React's virtual DOM
- Enhanced development experience

## Deployment

This React app can be deployed to any static hosting service:

- Netlify
- Vercel
- GitHub Pages
- AWS S3
- Firebase Hosting

Simply run `npm run build` and upload the contents of the `build` folder to your hosting provider.

## Customization

### Adding New Blog Posts
1. Add new entries to `src/blogData.js`
2. Add corresponding card data to `BlogSection.js`
3. Add images to `public/images/`

### Styling Changes
All styles are in `src/styles.css`. The CSS variables at the top make it easy to change colors and themes.

### Content Updates
Blog content is stored in `src/blogData.js` as JavaScript objects, making it easy to update text, add images, or modify post metadata.

## Technologies Used

- **React 18**: Modern React with hooks
- **CSS3**: Custom properties, Grid, Flexbox
- **JavaScript ES6+**: Modern JavaScript features
- **Intersection Observer API**: For scroll animations
- **CSS Animations**: Smooth transitions and effects

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## License

© 2026 Weekly Journey. All rights reserved.
