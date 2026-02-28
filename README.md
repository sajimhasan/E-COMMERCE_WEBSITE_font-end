# E-Commerce Front-End

A modern, responsive e-commerce front-end built with React and Tailwind CSS.

## Features

- **Product Catalog**: Browse products with search and category filtering
- **Product Details**: Modal view with full product information
- **Shopping Cart**: Add, remove, and update item quantities
- **Checkout Process**: Complete order form with shipping and payment placeholders
- **Responsive Design**: Mobile-first design that works on all devices
- **State Management**: React Context for cart state management

## Technologies Used

- **React 19** - UI library
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Build tool and development server
- **ESLint** - Code linting

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

### Build for Production

```bash
npm run build
```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Button.jsx      # Button component
│   ├── Card.jsx        # Card component
│   ├── Footer.jsx      # Footer component
│   ├── Navbar.jsx      # Navigation bar
│   └── ProductCard.jsx # Product display card
├── context/            # React Context for state management
│   └── CartContext.jsx # Cart state and actions
├── data/               # Static data
│   └── products.js     # Product catalog data
├── hooks/              # Custom React hooks
│   └── useCart.js      # Cart context hook
├── pages/              # Page components
│   ├── Cart.jsx        # Shopping cart page
│   ├── Checkout.jsx    # Checkout form page
│   └── ProductCatalog.jsx # Product listing page
├── App.jsx             # Main app component
├── index.css           # Global styles with Tailwind
└── main.jsx            # App entry point
```

## Features Overview

### Product Catalog
- Grid layout with responsive design
- Search functionality
- Category filtering
- Product cards with images and basic info

### Product Details
- Modal overlay with product information
- High-quality images
- Detailed descriptions and pricing
- Add to cart functionality

### Shopping Cart
- View all cart items
- Update quantities
- Remove items
- Calculate totals with shipping and tax

### Checkout
- Shipping information form
- Payment placeholder form
- Order summary
- Form validation

## Dummy Data

The application uses static product data with:
- Product titles and descriptions
- Pricing information
- Category classifications
- High-quality placeholder images from Unsplash

## Responsive Design

The application is built mobile-first with:
- Flexible grid layouts
- Responsive navigation
- Touch-friendly buttons
- Optimized for all screen sizes

## Future Enhancements

- User authentication
- Real payment integration
- Product reviews and ratings
- Wishlist functionality
- Order history
- Admin panel for product management

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
