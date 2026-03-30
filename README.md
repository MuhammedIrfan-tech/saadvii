# I Give Boutique - Premium Fashion Store

A fully responsive, beautifully designed fashion boutique website for I Give Boutique built with React, Bootstrap, React Icons, and AOS animations. Perfect for showcasing fashion collections, customer testimonials, and driving online sales.

## Features

✨ **Fully Responsive** - Works seamlessly on desktop, tablet, and mobile devices
👗 **Fashion Forward** - Modern design perfect for boutique fashion stores
🚀 **Smooth Animations** - AOS (Animate On Scroll) animations for engaging user experience
📱 **Mobile First** - Optimized for mobile shopping with responsive layouts
🎭 **Interactive Components** - Interactive forms, buttons, and hover effects
⚡ **Fast Performance** - Built with Vite for lightning-fast development and deployment

## Color Palette

- **Primary**: `#8B5CF6` (Purple)
- **Secondary**: `#EC4899` (Pink)
- **Accent**: `#F59E0B` (Amber)
- **Dark Background**: `#1F2937`
- **Light Background**: `#F9FAFB`

## Tech Stack

- **React** 18.2.0 - UI Library
- **Vite** - Fast build tool and development server
- **Bootstrap** 5.3.0 - Responsive CSS framework
- **React Icons** 5.0.0 - Icon library
- **AOS** 2.3.4 - Scroll animation library

## Project Structure

```
src/
├── components/
│   ├── Header.jsx        - Navigation header
│   ├── Hero.jsx          - Hero/Banner section
│   ├── Services.jsx      - Services showcase
│   ├── Portfolio.jsx     - Portfolio grid
│   ├── About.jsx         - About section
│   ├── Contact.jsx       - Contact form
│   └── Footer.jsx        - Footer with social links
├── App.jsx               - Main app component
├── App.css               - Global styles
└── main.jsx              - Entry point
```

## Installation & Setup

1. **Clone or extract the project**
   ```bash
   cd saadvii
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   The app will open at `http://localhost:5173`

## Available Scripts

### `npm run dev`
Starts the development server with hot module reloading.

### `npm run build`
Builds the project for production in the `dist` folder.

### `npm run preview`
Preview the production build locally.

## Sections

### 1. Header
- Sticky navigation bar
- Logo and site title
- Navigation links with hover effects
- Mobile-responsive hamburger menu
- CTA button for shopping

### 2. Hero Section
- Eye-catching gradient background
- Animated headline for boutique
- Floating elements animation
- Call-to-action buttons (Shop Collections & View Sale)
- Decorative emoji element

### 3. Why Shop With Us
- 6 service/benefit cards with icons
- Hover effects and animations
- Curated Collections, Premium Quality, Exclusive Brands info
- Personal Styling, Custom Alterations, Fast Shipping details
- Responsive grid layout

### 4. Collections
- 6 collection showcases (Summer, Winter, Casual, Accessories, Formal, Athletic)
- Hover overlay with collection details
- Zoom-in animations
- Shop Now buttons for each collection
- Responsive grid

### 5. About Us
- Boutique story and mission
- Brand information
- Signature features (Premium Quality, Fashion Forward, etc.)
- Side-by-side layout with emoji element

### 6. Contact Section
- Responsive contact form
- Form validation
- Name, email, subject, and message fields
- Submit button with icon
- Success message on submission

### 7. Footer
- Boutique information
- Quick navigation links
- Social media links
- Copyright information
- Gradient background

## Customization

### Change Colors
Edit the CSS variables in `src/App.css`:
```css
:root {
  --primary-color: #8B5CF6;
  --secondary-color: #EC4899;
  --accent-color: #F59E0B;
  /* ... other colors */
}
```

### Modify Content
Update text content directly in each component file:
- Update collections in `src/components/Portfolio.jsx`
- Modify boutique info in `src/components/About.jsx`
- Change benefits in `src/components/Services.jsx`
- Add store hours, location info as needed

### Add Product Gallery
Replace emoji placeholders with actual product images:
- Update portfolio image placeholders
- Add product photos to showcase collections
- Create gallery components for detailed views

### Add E-commerce Features
To convert to full e-commerce:
- Integrate shopping cart functionality
- Add product filtering/search
- Implement payment processing
- Add order tracking system

## Connect to Instagram

Update footer social links to point to your Instagram:
```jsx
<a href="https://www.instagram.com/saadhvi_designer_studio/">
  <FaInstagram />
</a>
```

Replace `saadhvi_designer_studio` with your actual Instagram handle.

### Future Enhancements

- Add blog section for fashion tips
- Integrate Instagram Feed widget
- Add customer testimonials/reviews
- Add size guide section
- Implement wishlist feature
- Add lookbook/style guides
- Customer loyalty program

- **Desktop**: ≥992px (lg)
- **Tablet**: 768px - 991px (md)
- **Mobile**: < 768px (sm)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Tips

- Replace emoji with actual product images (JPG/WebP format)
- Optimize images to reduce file size
- Consider lazy loading for product gallery
- Use CSS minification in production build
- Enable gzip compression on your server
- Add proper alt text for images (accessibility)

## Deployment

### Deploy to Netlify
1. Build the project: `npm run build`
2. Push to GitHub
3. Connect your repository to Netlify
4. Site will auto-deploy on push

### Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

### Deploy to GitHub Pages
1. Add to `package.json`: `"homepage": "https://yourusername.github.io/repo-name"`
2. Build: `npm run build`
3. Deploy using `gh-pages` package

## Future Enhancements

- Add blog section
- Integrate CMS for dynamic content
- Add dark mode toggle
- Implement email notification for form submissions
- Add testimonials section
- Create case study pages
- Add multi-language support

## License

Free to use and modify for your project.

## Support

For questions or issues, please contact us through the contact form on the website.

---

Made with ❤️ for I Give Boutique
