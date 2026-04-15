# ComfortHome Furniture Website

A modern, responsive e-commerce website for a furniture business built with React and Vite.

## Features

- **Modern Design**: Clean, professional UI with a warm color palette perfect for a furniture brand
- **Responsive Layout**: Fully responsive design that works on desktop, tablet, and mobile devices
- **Product Catalog**: Showcase furniture products with images, prices, and descriptions
- **Shopping Cart**: Functional shopping cart with add/remove items capability
- **Category Navigation**: Browse products by room categories (Living Room, Bedroom, Dining Room, Office)
- **Contact Form**: Customer inquiry form with contact information
- **About Section**: Company story and values
- **Smooth Animations**: Hover effects and transitions for enhanced user experience

## Tech Stack

- **React** - Frontend framework
- **Vite** - Build tool and dev server
- **CSS3** - Custom styling with CSS variables and Grid/Flexbox layouts

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd furniture-website
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The site will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

This creates optimized production files in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
furniture-website/
├── src/
│   ├── App.jsx          # Main application component
│   ├── index.css        # Global styles and component CSS
│   └── main.jsx         # Application entry point
├── public/              # Static assets
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
└── vite.config.js       # Vite configuration
```

## Customization

### Colors

The color scheme is defined in CSS variables in `src/index.css`:

```css
:root {
  --primary-color: #8B7355;    /* Brown accent */
  --secondary-color: #D4C4B5;  /* Light beige */
  --accent-color: #5C4A3D;     /* Dark brown */
  --text-dark: #2C2C2C;        /* Dark text */
  --text-light: #666666;       /* Light text */
  --white: #FFFFFF;
  --bg-light: #F9F8F6;         /* Light background */
  --success: #4CAF50;          /* Green for checkout */
}
```

### Products

Edit the `products` array in `src/App.jsx` to customize your product catalog:

```javascript
const products = [
  { id: 1, name: 'Modern Sofa', price: 1299, image: 'url' },
  // Add more products...
]
```

### Categories

Modify the `categories` array to change the room categories displayed.

## Pages/Sections

1. **Hero** - Eye-catching banner with call-to-action buttons
2. **Categories** - Shop by room type
3. **Products** - Featured products grid with add-to-cart functionality
4. **Features** - Why choose us (Free Shipping, Warranty, etc.)
5. **About** - Company information and story
6. **Contact** - Contact form and business information
7. **Footer** - Links, social media, and copyright

## License

This project is open source and available under the MIT License.
